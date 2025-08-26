import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });

export const createPaymentIntent = async (amount, currency = 'usd') => {
  return stripe.paymentIntents.create({
    amount,
    currency
  });
};

export const confirmPaymentIntent = async (paymentIntentId) => {
  return stripe.paymentIntents.confirm(paymentIntentId);
};