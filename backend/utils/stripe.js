import Stripe from "stripe";

let stripeInstance = null;

export const getStripe = () => {
    if (!stripeInstance) {
        const secretKey = process.env.STRIPE_SECRET_KEY;
        if (!secretKey) {
            throw new Error(
                "STRIPE_SECRET_KEY is not configured. Add it to your .env file."
            );
        }
        stripeInstance = new Stripe(secretKey, {
            apiVersion: "2025-04-30.basil",
        });
    }
    return stripeInstance;
};

export const isStripeConfigured = () => {
    return !!process.env.STRIPE_SECRET_KEY;
};
