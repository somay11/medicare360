import { useState, useEffect } from "react";
import {
    CreditCard,
    DollarSign,
    FileText,
    Download,
    CheckCircle2,
    Clock,
    AlertCircle,
    ShieldCheck,
    Search,
    Plus,
    X,
    Printer,
} from "lucide-react";
import { invoiceAPI, paymentAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import PaymentGatewayModal from "../../components/PaymentGatewayModal";
import toast from "react-hot-toast";

const InvoicesPage = () => {
    const { user, isDoctor, isAdmin } = useAuth();
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [payingInvoiceId, setPayingInvoiceId] = useState(null);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState(null);

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        setLoading(true);
        try {
            const { data } = await invoiceAPI.getInvoices();
            setInvoices(data.invoices || []);
        } catch (error) {
            console.error("Failed to fetch invoices:", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePay = async (invoiceId) => {
        setPayingInvoiceId(invoiceId);
        try {
            const { data } = await invoiceAPI.createPaymentIntent(invoiceId);
            if (data?.clientSecret) {
                setPaymentDetails({
                    paymentIntentId: data.paymentIntentId,
                    clientSecret: data.clientSecret,
                    amount: data.amount,
                    invoiceNumber: data.invoiceNumber,
                });
                setIsPaymentOpen(true);
            } else {
                await invoiceAPI.payInvoice(invoiceId, {
                    paymentMethod: "Credit Card",
                    transactionId: `TXN-${Date.now()}`,
                    cardLast4: "0000",
                });
                toast.success("Payment processed successfully! Invoice marked as paid.");
                fetchInvoices();
                if (selectedInvoice?._id === invoiceId) {
                    setSelectedInvoice((prev) => ({ ...prev, status: "paid", paidAt: new Date() }));
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to initiate payment");
        } finally {
            setPayingInvoiceId(null);
        }
    };

    const filteredInvoices = invoices.filter((inv) => {
        const matchesStatus = statusFilter === "all" || inv.status === statusFilter;
        const matchesSearch =
            !search ||
            inv.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
            inv.description?.toLowerCase().includes(search.toLowerCase()) ||
            inv.patient?.name?.toLowerCase().includes(search.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const handlePaymentSuccess = async (paymentData) => {
        if (!payingInvoiceId) return;
        setIsPaymentOpen(false);
        try {
            await invoiceAPI.payInvoice(payingInvoiceId, {
                paymentMethod: paymentData.paymentMethod || "Credit Card",
                transactionId: paymentData.transactionId || paymentData.paymentIntentId,
                cardLast4: paymentData.cardLast4,
            });
            toast.success(`Invoice ${paymentDetails?.invoiceNumber || payingInvoiceId} paid successfully!`);
            fetchInvoices();
            if (selectedInvoice?._id === payingInvoiceId) {
                setSelectedInvoice((prev) => ({ ...prev, status: "paid", paidAt: new Date() }));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to confirm payment");
        } finally {
            setPaymentDetails(null);
            setPayingInvoiceId(null);
        }
    };

    const totalBilled = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
    const totalPaid = invoices.filter((i) => i.status === "paid").reduce((sum, inv) => sum + (inv.amountDue || 0), 0);
    const totalDue = invoices.filter((i) => i.status === "pending").reduce((sum, inv) => sum + (inv.amountDue || 0), 0);

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* Header & Metrics */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Clinical Billing & Insurance Invoices
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Track consultation fees, pathology lab statements, and insurance claim coverage
                    </p>
                </div>
            </div>

            {/* Metrics Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="card p-5 bg-white border border-slate-100 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Billed</p>
                        <p className="text-2xl font-black text-slate-900 mt-1">${totalBilled.toFixed(2)}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{invoices.length} total billing records</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
                        <FileText className="h-6 w-6" />
                    </div>
                </div>

                <div className="card p-5 bg-white border border-slate-100 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Settled / Paid</p>
                        <p className="text-2xl font-black text-emerald-600 mt-1">${totalPaid.toFixed(2)}</p>
                        <p className="text-[10px] text-emerald-500 mt-0.5">Cleared via insurance & card</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6" />
                    </div>
                </div>

                <div className="card p-5 bg-white border border-slate-100 flex items-center justify-between shadow-sm">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600">Outstanding Due</p>
                        <p className="text-2xl font-black text-amber-600 mt-1">${totalDue.toFixed(2)}</p>
                        <p className="text-[10px] text-amber-500 mt-0.5">Pending patient co-pay</p>
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Clock className="h-6 w-6" />
                    </div>
                </div>
            </div>

            {/* Filter Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="card p-3 flex-1 flex items-center bg-white border border-slate-100 shadow-sm">
                    <Search className="h-4 w-4 text-slate-400 mr-2 ml-1 flex-shrink-0" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search invoice number, patient name, or description..."
                        className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="card p-3 bg-white text-xs font-semibold text-slate-700 border border-slate-100 focus:outline-none sm:w-44 shadow-sm cursor-pointer"
                >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending Co-Pay</option>
                    <option value="paid">Paid & Settled</option>
                </select>
            </div>

            {/* Invoices List Table */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : filteredInvoices.length === 0 ? (
                <div className="card p-12 text-center bg-white border border-slate-100">
                    <FileText className="h-14 w-14 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-800">No Invoices Found</h3>
                    <p className="text-xs text-slate-500 mt-1">There are no billing records matching your filter criteria.</p>
                </div>
            ) : (
                <div className="card bg-white border border-slate-100 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-3.5">Invoice #</th>
                                    <th className="px-6 py-3.5">Category & Description</th>
                                    <th className="px-6 py-3.5">Patient / Doctor</th>
                                    <th className="px-6 py-3.5">Insurance Coverage</th>
                                    <th className="px-6 py-3.5">Net Amount Due</th>
                                    <th className="px-6 py-3.5">Status</th>
                                    <th className="px-6 py-3.5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                                {filteredInvoices.map((inv) => (
                                    <tr key={inv._id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="px-6 py-4 font-mono font-bold text-slate-900">
                                            {inv.invoiceNumber}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-900">{inv.category}</p>
                                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{inv.description}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-900">{inv.patient?.name || "Patient"}</p>
                                            <p className="text-[10px] text-slate-400">{inv.doctor ? `Dr. ${inv.doctor.name}` : "Clinical Center"}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="badge badge-green text-[10px] font-semibold">
                                                -${inv.insuranceCoverage?.toFixed(2) || "0.00"} Covered
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-black text-sm text-slate-900">
                                                ${inv.amountDue?.toFixed(2)}
                                            </span>
                                            <span className="text-[10px] text-slate-400 block">Total: ${inv.amount?.toFixed(2)}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`badge ${
                                                inv.status === "paid" ? "badge-green" : "badge-yellow"
                                            } text-[10px] uppercase font-bold`}>
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button
                                                    onClick={() => setSelectedInvoice(inv)}
                                                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-[11px] transition-colors"
                                                >
                                                    View Slip
                                                </button>
                                                {inv.status === "pending" && (
                                                    <button
                                                        onClick={() => handlePay(inv._id)}
                                                        disabled={payingInvoiceId === inv._id}
                                                        className="btn-primary py-1.5 px-3 text-[11px] font-bold shadow-sm"
                                                    >
                                                        {payingInvoiceId === inv._id ? <Spinner size="sm" /> : "Pay Now"}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* View / Print Invoice Modal */}
            {selectedInvoice && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <div>
                                <h3 className="text-lg font-black text-slate-900">Clinical Invoice Statement</h3>
                                <p className="text-xs text-slate-400 font-mono">{selectedInvoice.invoiceNumber}</p>
                            </div>
                            <button
                                onClick={() => setSelectedInvoice(null)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Invoice Header Details */}
                        <div className="grid grid-cols-2 gap-4 text-xs">
                            <div className="p-3.5 rounded-2xl bg-slate-50">
                                <span className="text-slate-400 block text-[10px] uppercase font-bold">Billed To</span>
                                <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedInvoice.patient?.name}</p>
                                <p className="text-slate-500 mt-0.5">{selectedInvoice.patient?.email}</p>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-slate-50">
                                <span className="text-slate-400 block text-[10px] uppercase font-bold">Healthcare Provider</span>
                                <p className="font-bold text-slate-900 text-sm mt-0.5">MediCare360 Health System</p>
                                <p className="text-slate-500 mt-0.5">{selectedInvoice.doctor?.name || "Clinical Diagnostic Lab"}</p>
                            </div>
                        </div>

                        {/* Line Items */}
                        <div className="border border-slate-100 rounded-2xl overflow-hidden text-xs">
                            <div className="bg-slate-50 p-3 font-semibold text-slate-600 flex justify-between">
                                <span>Service Description</span>
                                <span>Amount</span>
                            </div>
                            <div className="divide-y divide-slate-100 p-3 space-y-2">
                                {selectedInvoice.items?.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center text-slate-800">
                                        <span>{item.description} (Qty: {item.quantity})</span>
                                        <span className="font-bold">${item.amount?.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Totals Calculation */}
                        <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs">
                            <div className="flex justify-between text-slate-300">
                                <span>Gross Charges</span>
                                <span>${selectedInvoice.amount?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-emerald-400">
                                <span>Insurance Coverage Benefit</span>
                                <span>-${selectedInvoice.insuranceCoverage?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-black text-base text-white pt-2 border-t border-white/10">
                                <span>Net Patient Co-Pay Due</span>
                                <span>${selectedInvoice.amountDue?.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Modal Action Footer */}
                        <div className="flex items-center justify-between pt-2">
                            <button
                                onClick={() => window.print()}
                                className="btn-secondary py-2.5 px-4 text-xs font-bold flex items-center space-x-1.5"
                            >
                                <Printer className="h-4 w-4" />
                                <span>Print Official Receipt</span>
                            </button>

                            {selectedInvoice.status === "pending" && (
                                <button
                                    onClick={() => handlePay(selectedInvoice._id)}
                                    disabled={payingInvoiceId === selectedInvoice._id}
                                    className="btn-primary py-2.5 px-6 text-xs font-bold flex items-center space-x-2"
                                >
                                    <CreditCard className="h-4 w-4" />
                                    <span>Pay Outstanding (${selectedInvoice.amountDue?.toFixed(2)})</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
            
            {/* Stripe Payment Gateway Modal */}
            <PaymentGatewayModal
                isOpen={isPaymentOpen}
                onClose={() => {
                    setIsPaymentOpen(false);
                    setPaymentDetails(null);
                    setPayingInvoiceId(null);
                }}
                onPaymentSuccess={handlePaymentSuccess}
                totalAmount={paymentDetails?.amount || 0}
                orderDetails={{
                    invoiceNumber: paymentDetails?.invoiceNumber,
                    paymentIntentId: paymentDetails?.paymentIntentId,
                }}
            />
        </div>
    );
};

export default InvoicesPage;
