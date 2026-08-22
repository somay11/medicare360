import Stripe from "stripe";

let stripeInstance = null;

function getStripe() {
    if (!stripeInstance) {
        const secretKey = process.env.STRIPE_SECRET_KEY;
        if (!secretKey) {
            throw new Error("STRIPE_SECRET_KEY is not configured in environment variables");
        }
        stripeInstance = new Stripe(secretKey, {
            apiVersion: "2025-04-30.basil",
        });
    }
    return stripeInstance;
}

// @desc    Create a Stripe payment intent
// @route   POST /api/payments/create-intent
// @access  Private
export const createPaymentIntent = async (req, res, next) => {
    try {
        const { amount, currency = "usd", metadata = {} } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment amount",
            });
        }

        const stripe = getStripe();

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100),
            currency,
            metadata: {
                userId: req.user._id.toString(),
                ...metadata,
            },
        });

        res.status(200).json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
            amount: paymentIntent.amount / 100,
            currency: paymentIntent.currency,
            status: paymentIntent.status,
        });
    } catch (error) {
        console.error("Stripe createPaymentIntent error:", error);
        next(error);
    }
};

// @desc    Confirm Stripe payment intent
// @route   POST /api/payments/confirm
// @access  Private
export const confirmPayment = async (req, res, next) => {
    try {
        const { paymentIntentId } = req.body;

        if (!paymentIntentId) {
            return res.status(400).json({
                success: false,
                message: "Payment intent ID is required",
            });
        }

        const stripe = getStripe();
        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

        res.status(200).json({
            success: true,
            paymentIntent: {
                id: paymentIntent.id,
                status: paymentIntent.status,
                amount: paymentIntent.amount / 100,
                currency: paymentIntent.currency,
                cardLast4: paymentIntent.charges?.data?.[0]?.payment_method_details?.card?.last4 || null,
            },
        });
    } catch (error) {
        console.error("Stripe confirmPayment error:", error);
        next(error);
    }
};

// @desc    Get payment intent status
// @route   GET /api/payments/status/:paymentIntentId
// @access  Private
export const getPaymentStatus = async (req, res, next) => {
    try {
        const stripe = getStripe();
        const paymentIntent = await stripe.paymentIntents.retrieve(req.params.paymentIntentId);

        res.status(200).json({
            success: true,
            status: paymentIntent.status,
            amount: paymentIntent.amount / 100,
            currency: paymentIntent.currency,
        });
    } catch (error) {
        console.error("Stripe getPaymentStatus error:", error);
        next(error);
    }
};
