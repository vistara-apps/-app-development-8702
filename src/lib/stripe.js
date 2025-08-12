import Stripe from 'stripe'

// Replace with your actual Stripe secret key (this should be in environment variables)
const stripe = new Stripe('sk_test_51234567890abcdef...', {
  apiVersion: '2023-10-16',
})

export default stripe