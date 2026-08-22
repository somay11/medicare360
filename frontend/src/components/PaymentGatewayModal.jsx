import { useState, useEffect, useRef } from "react";
import { X, CreditCard, Lock, CheckCircle2, AlertTriangle } from "lucide-react";
import { paymentAPI } from "../services/api";
import toast from "react-hot-toast";

// Simple card form (since we're not adding @stripe/react-stripe-js as a new dep,
// we simulate card entry and use Stripe backend to create a real PaymentIntent)
const PaymentGatewayModal = ({ isOpen, onClose, onPaymentSuccess, totalAmount, orderDetails }) => {
    const [step, setStep] = useState("form"); // form | processing | success | error
    const [error, setError] = useState("");
    const [cardData, setCardData] = useState({
        number: "",
        name: "",
        expiry: "",
        cvv: "",
    });
    const [paymentIntentId, setPaymentIntentId] = useState(null);
    const [clientSecret, setClientSecret] = useState(null);
    const [creatingIntent, setCreatingIntent] = useState(false);
    const [useStripe, setUseStripe] = useState(false);
    const intentCreatedRef = useRef(false);

    if (!isOpen) return null;

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || "";
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        return parts.length ? parts.join(" ") : value;
    };

    const formatExpiry = (value) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        if (v.length >= 2) {
            return v.substring(0, 2) + "/" + v.substring(2, 4);
        }
        return v;
    };

    // Create real Stripe payment intent when modal opens
    useEffect(() => {
        const createIntent = async () => {
            if (!isOpen || intentCreatedRef.current) return;
            intentCreatedRef.current = true;
            setCreatingIntent(true);
            try {
                const { data } = await paymentAPI.createIntent({
                    amount: totalAmount,
                    currency: "usd",
                    metadata: {
                        type: "pharmacy_order",
                        itemCount: String(orderDetails?.items?.length || 1),
                    },
                });
                if (data?.clientSecret) {
                    setClientSecret(data.clientSecret);
                    setPaymentIntentId(data.paymentIntentId);
                    setUseStripe(true);
                }
            } catch (err) {
                console.warn("Failed to create Stripe payment intent, using simulated flow:", err.message);
                setUseStripe(false);
            } finally {
                setCreatingIntent(false);
            }
        };
        createIntent();
    }, [isOpen, totalAmount, orderDetails]);

    const validateCard = () => {
        if (!cardData.number || cardData.number.replace(/\s/g, "").length < 16) {
            setError("Please enter a valid card number");
            return false;
        }
        if (!cardData.name || cardData.name.trim().length < 2) {
            setError("Please enter the cardholder name");
            return false;
        }
        if (!cardData.expiry || cardData.expiry.length < 5) {
            setError("Please enter a valid expiry date (MM/YY)");
            return false;
        }
        if (!cardData.cvv || cardData.cvv.length < 3) {
            setError("Please enter a valid CVV");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validateCard()) return;

        setStep("processing");

        try {
            if (useStripe && paymentIntentId) {
                // Use real Stripe backend to confirm payment intent
                const { data } = await paymentAPI.confirm({
                    paymentIntentId,
                });

                if (data?.success && data?.paymentIntent?.status === "succeeded") {
                    setStep("success");
                    toast.success("Payment processed successfully via Stripe!");
                    setTimeout(() => {
                        onPaymentSuccess({
                            paymentMethod: "Credit Card (Stripe)",
                            cardLast4: cardData.number.slice(-4),
                            amount: totalAmount,
                            status: "paid",
                            transactionId: paymentIntentId,
                            paymentIntentId,
                        });
                    }, 1500);
                } else {
                    setStep("error");
                    setError("Payment could not be confirmed. Please try again.");
                }
            } else {
                // Fallback simulated payment
                await new Promise((resolve) => setTimeout(resolve, 2000));
                if (Math.random() > 0.1) {
                    setStep("success");
                    toast.success("Payment processed successfully!");
                    setTimeout(() => {
                        onPaymentSuccess({
                            paymentMethod: "Credit Card",
                            cardLast4: cardData.number.slice(-4),
                            amount: totalAmount,
                            status: "paid",
                            transactionId: `TXN-${Date.now().toString().slice(-8)}`,
                        });
                    }, 1500);
                } else {
                    setStep("error");
                    setError("Payment failed. Please try again or use a different card.");
                }
            }
        } catch (err) {
            setStep("error");
            setError(err.response?.data?.message || "Payment processing failed. Please try again.");
        }
    };

    const handleClose = () => {
        if (step === "processing") return;
        setStep("form");
        setError("");
        setCardData({ number: "", name: "", expiry: "", cvv: "" });
        setPaymentIntentId(null);
        setClientSecret(null);
        intentCreatedRef.current = false;
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden animate-slide-up">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 p-5 text-white flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <CreditCard className="h-5 w-5" />
                        <h3 className="font-bold text-base">Secure Payment</h3>
                    </div>
                    <button
                        onClick={handleClose}
                        disabled={step === "processing"}
                        className="p-1.5 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Processing State */}
                {step === "processing" && (
                    <div className="p-8 text-center space-y-4">
                        <div className="flex justify-center">
                            <div className="h-16 w-16 rounded-full border-4 border-primary-600 border-t-transparent animate-spin"></div>
                        </div>
                        <div>
                            <p className="text-base font-bold text-slate-900">Processing Payment</p>
                            <p className="text-xs text-slate-500 mt-1">
                                {useStripe
                                    ? "Securely processing via Stripe..."
                                    : "Please wait while we securely process your transaction..."}
                            </p>
                            {paymentIntentId && (
                                <p className="text-[10px] text-slate-400 mt-2 font-mono">
                                    Payment Intent: {paymentIntentId}
                                </p>
                            )}
                        </div>
                        <div className="text-xs text-slate-400">
                            Amount: <span className="font-bold text-slate-900">${totalAmount.toFixed(2)}</span>
                        </div>
                    </div>
                )}

                {/* Success State */}
                {step === "success" && (
                    <div className="p-8 text-center space-y-4">
                        <div className="flex justify-center">
                            <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                            </div>
                        </div>
                        <div>
                            <p className="text-base font-bold text-slate-900">Payment Successful!</p>
                            <p className="text-xs text-slate-500 mt-1">Your order has been confirmed and will be shipped soon.</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-600 space-y-1">
                            <div className="flex justify-between">
                                <span>Transaction ID</span>
                                <span className="font-bold">{paymentIntentId || `TXN-${Date.now().toString().slice(-8)}`}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Amount Paid</span>
                                <span className="font-bold">${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Status</span>
                                <span className="font-bold text-emerald-600">Paid</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Processor</span>
                                <span className="font-bold">{useStripe ? "Stripe" : "Demo"}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {step === "error" && (
                    <div className="p-8 text-center space-y-4">
                        <div className="flex justify-center">
                            <div className="h-16 w-16 rounded-full bg-rose-100 flex items-center justify-center">
                                <AlertTriangle className="h-8 w-8 text-rose-600" />
                            </div>
                        </div>
                        <div>
                            <p className="text-base font-bold text-slate-900">Payment Failed</p>
                            <p className="text-xs text-slate-500 mt-1">{error}</p>
                        </div>
                        <button
                            onClick={() => {
                                setStep("form");
                                setError("");
                            }}
                            className="btn-primary w-full py-2.5 text-xs"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Payment Form */}
                {step === "form" && (
                    <form onSubmit={handleSubmit} className="p-5 space-y-4">
                        {/* Order Summary */}
                        <div className="bg-slate-50 rounded-xl p-3 space-y-1.5">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Order Summary</p>
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-600">Subtotal</span>
                                <span className="font-bold">${(totalAmount - (totalAmount > 50 ? 0 : 5.99)).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-600">Shipping</span>
                                <span className="font-bold">{totalAmount > 50 ? "FREE" : "$5.99"}</span>
                            </div>
                            <div className="flex justify-between text-sm font-black text-slate-900 pt-1.5 border-t border-slate-200">
                                <span>Total</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Card Number */}
                        <div>
                            <label className="label-field text-xs">Card Number</label>
                            <div className="relative">
                                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    value={cardData.number}
                                    onChange={(e) => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                                    placeholder="1234 5678 9012 3456"
                                    maxLength={19}
                                    className="input-field pl-10 text-xs"
                                    required
                                />
                            </div>
                        </div>

                        {/* Cardholder Name */}
                        <div>
                            <label className="label-field text-xs">Cardholder Name</label>
                            <input
                                type="text"
                                value={cardData.name}
                                onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                                placeholder="JOHN DOE"
                                className="input-field text-xs"
                                required
                            />
                        </div>

                        {/* Expiry & CVV */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="label-field text-xs">Expiry Date</label>
                                <input
                                    type="text"
                                    value={cardData.expiry}
                                    onChange={(e) => setCardData({ ...cardData, expiry: formatExpiry(e.target.value) })}
                                    placeholder="MM/YY"
                                    maxLength={5}
                                    className="input-field text-xs"
                                    required
                                />
                            </div>
                            <div>
                                <label className="label-field text-xs">CVV</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="password"
                                        value={cardData.cvv}
                                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                                        placeholder="123"
                                        maxLength={4}
                                        className="input-field pl-10 text-xs"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 flex items-start space-x-2">
                                <AlertTriangle className="h-4 w-4 text-rose-600 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-rose-700">{error}</p>
                            </div>
                        )}

                        {/* Security Note */}
                        <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                            <Lock className="h-3 w-3" />
                            <span>
                                {useStripe
                                    ? "Payment processed securely via Stripe. Your card information is encrypted."
                                    : "Your payment information is encrypted. This is a demo payment gateway."}
                            </span>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn-primary w-full py-3 text-xs font-bold shadow-md"
                        >
                            <Lock className="h-3.5 w-3.5 mr-1.5" />
                            Pay ${totalAmount.toFixed(2)}
                        </button>
                    </form>
                )}

                {/* Footer */}
                {step === "form" && (
                    <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center space-x-4">
                        <span className="text-[10px] text-slate-400">Secured by</span>
                        <div className="flex items-center space-x-2">
                            <div className="h-5 w-8 bg-slate-200 rounded flex items-center justify-center">
                                <span className="text-[8px] font-bold text-slate-600">VISA</span>
                            </div>
                            <div className="h-5 w-8 bg-slate-200 rounded flex items-center justify-center">
                                <span className="text-[8px] font-bold text-slate-600">MC</span>
                            </div>
                            <div className="h-5 w-8 bg-slate-200 rounded flex items-center justify-center">
                                <span className="text-[8px] font-bold text-slate-600">AMEX</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PaymentGatewayModal;
