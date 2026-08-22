import { useState, useEffect } from "react";
import {
    Pill,
    Search,
    Filter,
    ShoppingCart,
    ShieldCheck,
    Truck,
    Clock,
    Plus,
    Minus,
    Trash2,
    CheckCircle2,
    AlertCircle,
    X,
    Sparkles,
    FileText,
} from "lucide-react";
import { pharmacyAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";
import PaymentGatewayModal from "../components/PaymentGatewayModal";
import toast from "react-hot-toast";

const PharmacyPage = () => {
    const { user, isPatient } = useAuth();
    const [medicines, setMedicines] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("catalog"); // "catalog" | "orders"
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isOrdering, setIsOrdering] = useState(false);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [pendingOrderDetails, setPendingOrderDetails] = useState(null);
    const [shippingAddress, setShippingAddress] = useState({
        street: "742 Evergreen Terrace",
        city: "Springfield",
        state: "IL",
        zipCode: "62704",
    });
    const [prescriptionNote, setPrescriptionNote] = useState("");

    const categories = [
        "All",
        "Cardiology",
        "Antibiotics",
        "Pain Relief",
        "Diabetes",
        "Respiratory",
        "Vitamins & Supplements",
    ];

    useEffect(() => {
        fetchMedicines();
        if (user) {
            fetchOrders();
        }
    }, [selectedCategory, search]);

    const fetchMedicines = async () => {
        setLoading(true);
        try {
            const params = {};
            if (selectedCategory !== "All") params.category = selectedCategory;
            if (search) params.search = search;
            const { data } = await pharmacyAPI.getMedicines(params);
            setMedicines(data.medicines || []);
        } catch (error) {
            console.error("Failed to fetch medicines:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchOrders = async () => {
        try {
            const { data } = await pharmacyAPI.getMyOrders();
            setOrders(data.orders || []);
        } catch (error) {
            console.error("Failed to fetch pharmacy orders:", error);
        }
    };

    const addToCart = (med) => {
        setCart((prev) => {
            const existing = prev.find((item) => item._id === med._id);
            if (existing) {
                return prev.map((item) =>
                    item._id === med._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...med, quantity: 1 }];
        });
        toast.success(`Added ${med.name} to prescription cart`);
    };

    const updateQuantity = (id, delta) => {
        setCart((prev) =>
            prev
                .map((item) => {
                    if (item._id === id) {
                        const newQty = item.quantity + delta;
                        return newQty > 0 ? { ...item, quantity: newQty } : null;
                    }
                    return item;
                })
                .filter(Boolean)
        );
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item._id !== id));
        toast.success("Item removed from cart");
    };

    const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = cartSubtotal > 50 ? 0 : 5.99;
    const cartTotal = cartSubtotal + (cart.length > 0 ? shippingFee : 0);

    const initiateCheckout = async () => {
        if (cart.length === 0) return;

        setIsOrdering(true);
        try {
            const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const shipping = subtotal > 50 ? 0 : 5.99;
            const total = subtotal + shipping;

            await pharmacyAPI.createPaymentIntent({
                amount: total,
                items: cart.map((item) => ({
                    medicineId: item._id,
                    quantity: item.quantity,
                })),
            });

            setPendingOrderDetails({
                items: cart.map((item) => ({
                    medicineId: item._id,
                    quantity: item.quantity,
                })),
                shippingAddress,
                prescriptionNote,
            });
            setIsPaymentOpen(true);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to initiate payment");
        } finally {
            setIsOrdering(false);
        }
    };

    const handlePaymentSuccess = async (paymentData) => {
        setIsPaymentOpen(false);
        setIsOrdering(true);
        try {
            if (!pendingOrderDetails) return;

            const orderPayload = {
                ...pendingOrderDetails,
                paymentMethod: paymentData.paymentMethod || "Credit Card",
                paymentStatus: paymentData.status || "paid",
                transactionId: paymentData.transactionId || `TXN-${Date.now()}`,
                cardLast4: paymentData.cardLast4,
            };

            await pharmacyAPI.createOrder(orderPayload);
            toast.success("Order placed successfully! Delivery scheduled.");
            setCart([]);
            setIsCartOpen(false);
            fetchOrders();
            setActiveTab("orders");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to place order");
        } finally {
            setIsOrdering(false);
            setPendingOrderDetails(null);
        }
    };

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* Header Banner */}
            <div className="card p-8 bg-gradient-to-r from-slate-900 via-primary-950 to-indigo-950 text-white rounded-3xl relative overflow-hidden shadow-xl">
                <div className="absolute right-0 top-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-primary-300 text-xs font-bold mb-3">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                            <span>FDA Verified E-Pharmacy & Rx Fulfillment</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                            MediCare360 Digital Pharmacy
                        </h1>
                        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mt-2 leading-relaxed">
                            Order prescribed medications, clinical vitamins, and home essentials with doorstep expedited cold-chain delivery.
                        </p>
                    </div>

                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative px-5 py-3 rounded-2xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:bg-slate-50 transition-all flex items-center space-x-2"
                        >
                            <ShoppingCart className="h-4 w-4 text-primary-600" />
                            <span>Prescription Cart</span>
                            {cart.length > 0 && (
                                <span className="h-5 w-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-black">
                                    {cart.reduce((acc, i) => acc + i.quantity, 0)}
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Navigation Pills */}
                <div className="flex items-center space-x-3 mt-6 pt-6 border-t border-white/10">
                    <button
                        onClick={() => setActiveTab("catalog")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            activeTab === "catalog"
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-slate-300 hover:text-white hover:bg-white/10"
                        }`}
                    >
                        Medication Catalog
                    </button>
                    {user && (
                        <button
                            onClick={() => setActiveTab("orders")}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                                activeTab === "orders"
                                ? "bg-white text-slate-900 shadow-sm"
                                : "text-slate-300 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            <Truck className="h-3.5 w-3.5" />
                            <span>My Rx Deliveries ({orders.length})</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Main Content Body */}
            {activeTab === "catalog" ? (
                <div className="space-y-6">
                    {/* Filters & Search */}
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
                        {/* Search Input */}
                        <div className="card p-2.5 bg-white border border-slate-100 flex items-center flex-1 max-w-md shadow-sm">
                            <Search className="h-4 w-4 text-slate-400 mr-2 ml-1 flex-shrink-0" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by medication name, generic compound, or brand..."
                                className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                            />
                        </div>

                        {/* Category Chips */}
                        <div className="flex items-center space-x-2 overflow-x-auto pb-1 max-w-full">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                                        selectedCategory === cat
                                            ? "bg-slate-900 text-white shadow-sm"
                                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Medicines Grid */}
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <Spinner size="lg" />
                        </div>
                    ) : medicines.length === 0 ? (
                        <div className="card p-12 text-center bg-white border border-slate-100">
                            <Pill className="h-16 w-16 text-slate-300 mx-auto mb-3" />
                            <h3 className="text-base font-bold text-slate-800">No Medications Found</h3>
                            <p className="text-xs text-slate-500 mt-1">Try refining your search terms or category selection.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {medicines.map((med) => (
                                <div
                                    key={med._id}
                                    className="group relative bg-white rounded-3xl p-5 border border-slate-100 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                                >
                                    {/* Top gradient accent on hover */}
                                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                    <div>
                                        <div className="flex items-start justify-between gap-2 mb-3">
                                            <div className="h-10 w-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                                                <Pill className="h-5 w-5" />
                                            </div>
                                            <div className="flex flex-col items-end space-y-1">
                                                <span className="badge badge-blue text-[10px] font-bold">
                                                    {med.category}
                                                </span>
                                                {med.prescriptionRequired && (
                                                    <span className="badge badge-purple text-[10px]">
                                                        Rx Required
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <h3 className="font-bold text-slate-900 text-sm">{med.name}</h3>
                                        <p className="text-xs text-slate-400 italic mt-0.5">{med.genericName}</p>
                                        
                                        <div className="flex items-center space-x-2 mt-2 text-[11px] text-slate-500">
                                            <span className="bg-slate-100 px-2 py-0.5 rounded-md font-semibold text-slate-700">
                                                {med.strength}
                                            </span>
                                            <span>•</span>
                                            <span>{med.dosageForm}</span>
                                            <span>•</span>
                                            <span className="text-slate-400">{med.manufacturer}</span>
                                        </div>

                                        <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                                            {med.description}
                                        </p>
                                    </div>

                                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                                        <div>
                                            <span className="text-[10px] text-slate-400 block">Unit Price</span>
                                            <span className="text-lg font-black text-slate-900 group-hover:text-primary-600 transition-colors">${med.price.toFixed(2)}</span>
                                        </div>

                                        <button
                                            onClick={() => addToCart(med)}
                                            className="btn-primary py-2 px-4 text-xs font-bold flex items-center space-x-1 shadow-sm group-hover:shadow-md transition-all"
                                        >
                                            <Plus className="h-3.5 w-3.5" />
                                            <span>Add to Rx Cart</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                /* Orders & Delivery Tracking Tab */
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">Your Prescription Orders & Deliveries</h2>
                        <span className="text-xs text-slate-500 font-semibold">{orders.length} Dispatched Shipments</span>
                    </div>

                    {orders.length === 0 ? (
                        <div className="card p-12 text-center bg-white border border-slate-100">
                            <Truck className="h-14 w-14 text-slate-300 mx-auto mb-3" />
                            <h3 className="text-base font-bold text-slate-800">No Pharmacy Orders Yet</h3>
                            <p className="text-xs text-slate-500 mt-1">Browse the medication catalog and place your first prescription delivery.</p>
                            <button
                                onClick={() => setActiveTab("catalog")}
                                className="btn-primary py-2 px-5 text-xs font-bold mt-4"
                            >
                                Browse Medication Catalog
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order._id} className="card p-6 bg-white border border-slate-100 shadow-sm space-y-4">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <span className="font-bold text-sm text-slate-900">Order #{order._id.slice(-6).toUpperCase()}</span>
                                                <span className={`badge ${
                                                    order.status === "delivered"
                                                        ? "badge-green"
                                                        : order.status === "shipped"
                                                        ? "badge-blue"
                                                        : "badge-yellow"
                                                } text-[10px] uppercase font-bold`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-slate-400 mt-0.5">
                                                Placed on {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] text-slate-400 block">Total Charged</span>
                                            <span className="text-base font-black text-slate-900">${order.totalAmount?.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div className="space-y-2 text-xs">
                                        {order.items?.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl">
                                                <div>
                                                    <span className="font-bold text-slate-800">{item.name}</span>
                                                    <span className="text-slate-400 ml-2">({item.strength || "Standard"})</span>
                                                </div>
                                                <div className="text-right font-semibold text-slate-700">
                                                    Qty {item.quantity} × ${item.price?.toFixed(2)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Shipping & Delivery Estimate */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                                        <div className="flex items-center space-x-1">
                                            <Truck className="h-3.5 w-3.5 text-primary-600" />
                                            <span>Delivering to: {order.shippingAddress?.street}, {order.shippingAddress?.city}</span>
                                        </div>
                                        <div className="flex items-center space-x-1 text-emerald-600 font-bold">
                                            <CheckCircle2 className="h-3.5 w-3.5" />
                                            <span>Est. Delivery: {order.estimatedDeliveryDate ? new Date(order.estimatedDeliveryDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "In 2-3 business days"}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Shopping Cart Drawer Modal */}
            {isCartOpen && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
                    <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary-50 to-white">
                            <div className="flex items-center space-x-2">
                                <ShoppingCart className="h-5 w-5 text-primary-600" />
                                <h3 className="font-bold text-slate-900 text-base">Your Prescription Cart</h3>
                                {cart.length > 0 && (
                                    <span className="badge badge-blue text-[10px] font-bold">
                                        {cart.reduce((acc, i) => acc + i.quantity, 0)} items
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                            {cart.length === 0 ? (
                                <div className="text-center py-16 space-y-3">
                                    <ShoppingCart className="h-12 w-12 text-slate-300 mx-auto" />
                                    <p className="text-sm font-bold text-slate-700">Cart is empty</p>
                                    <p className="text-xs text-slate-400">Add medications from the catalog to proceed.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {cart.map((item) => (
                                        <div key={item._id} className="group bg-slate-50 rounded-2xl p-3 border border-slate-100 flex items-center justify-between text-xs hover:border-primary-200 hover:bg-primary-50/30 transition-all">
                                            <div className="min-w-0 flex-1 pr-2">
                                                <p className="font-bold text-slate-900 truncate">{item.name}</p>
                                                <p className="text-slate-400 text-[10px]">{item.strength} • ${item.price.toFixed(2)}</p>
                                            </div>
                                            <div className="flex items-center space-x-2 flex-shrink-0">
                                                <button
                                                    onClick={() => updateQuantity(item._id, -1)}
                                                    className="p-1.5 rounded-lg bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-colors"
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </button>
                                                <span className="font-bold text-slate-800 w-5 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item._id, 1)}
                                                    className="p-1.5 rounded-lg bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-colors"
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </button>
                                                <button
                                                    onClick={() => removeFromCart(item._id)}
                                                    className="p-1.5 text-rose-500 hover:text-rose-700 ml-1 hover:bg-rose-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Shipping details */}
                                    <div className="pt-4 border-t border-slate-100 space-y-3">
                                        <label className="label-field text-xs">Delivery Address</label>
                                        <input
                                            type="text"
                                            value={shippingAddress.street}
                                            onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                                            placeholder="Street address"
                                            className="input-field text-xs"
                                        />
                                        <div className="grid grid-cols-2 gap-2">
                                            <input
                                                type="text"
                                                value={shippingAddress.city}
                                                onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                                                placeholder="City"
                                                className="input-field text-xs"
                                            />
                                            <input
                                                type="text"
                                                value={shippingAddress.zipCode}
                                                onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                                                placeholder="ZIP Code"
                                                className="input-field text-xs"
                                            />
                                        </div>

                                        <label className="label-field text-xs">Prescription Note / Doctor Reference</label>
                                        <textarea
                                            value={prescriptionNote}
                                            onChange={(e) => setPrescriptionNote(e.target.value)}
                                            placeholder="Doctor's name, Rx number, or special instructions..."
                                            rows={2}
                                            className="input-field text-xs"
                                        />
                                    </div>
                                </div>
                            )}
                            {cart.length > 0 && (
                                <div className="pt-4 border-t border-slate-100 space-y-3">
                                <div className="space-y-1.5 text-xs text-slate-600">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>${cartSubtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping (Cold-Chain Fast Delivery)</span>
                                        <span className={shippingFee === 0 ? "text-emerald-600 font-bold" : ""}>{shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-100">
                                        <span>Total</span>
                                        <span>${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={initiateCheckout}
                                    disabled={isOrdering}
                                    className="btn-primary w-full py-3 text-xs font-bold shadow-md flex items-center justify-center space-x-2"
                                >
                                    {isOrdering ? (
                                        <Spinner size="sm" />
                                    ) : (
                                        <>
                                            <CheckCircle2 className="h-4 w-4" />
                                            <span>Proceed to Payment ({cartTotal.toFixed(2)})</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
        <PaymentGatewayModal
            isOpen={isPaymentOpen}
            onClose={() => {
                setIsPaymentOpen(false);
                setPendingOrderDetails(null);
            }}
            onPaymentSuccess={handlePaymentSuccess}
            totalAmount={cartTotal}
            orderDetails={pendingOrderDetails}
        />
    </>
    );
};

export default PharmacyPage;
