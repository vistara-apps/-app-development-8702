import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Check, Zap, Star, Crown } from 'lucide-react'
import { formatCurrency, formatNumber } from '../lib/utils'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for getting started',
    price: 0,
    tokenAllowance: 10000,
    overageRate: 15, // $0.15 per token
    features: [
      'Up to 10,000 tokens/month',
      'Basic usage tracking',
      'Email support',
      'Standard overage rates',
    ],
    icon: Zap,
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For growing businesses',
    price: 2900, // $29.00
    tokenAllowance: 100000,
    overageRate: 10, // $0.10 per token
    features: [
      'Up to 100,000 tokens/month',
      'Advanced usage analytics',
      'Priority support',
      'Reduced overage rates',
      'Usage alerts',
      'Custom billing notifications',
    ],
    icon: Star,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large-scale operations',
    price: 9900, // $99.00
    tokenAllowance: 500000,
    overageRate: 5, // $0.05 per token
    features: [
      'Up to 500,000 tokens/month',
      'Real-time usage monitoring',
      'Dedicated support',
      'Lowest overage rates',
      'Custom usage caps',
      'API access',
      'White-label options',
    ],
    icon: Crown,
    popular: false,
  },
]

export default function PlansPage() {
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [isAnnual, setIsAnnual] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSelectPlan = async (planId) => {
    setLoading(true)
    setSelectedPlan(planId)
    
    // Simulate API call to Stripe
    try {
      // Here you would create a Stripe checkout session
      console.log('Creating checkout session for plan:', planId)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Redirect to Stripe Checkout would happen here
      alert(`Redirecting to checkout for ${plans.find(p => p.id === planId)?.name} plan`)
    } catch (error) {
      console.error('Error creating checkout session:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-text-primary">Choose Your Plan</h1>
        <p className="text-text-secondary mt-2">
          Select the perfect plan for your token usage needs
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-4 p-1 bg-gray-100 rounded-lg">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              !isAnnual 
                ? 'bg-surface text-text-primary shadow-sm' 
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              isAnnual 
                ? 'bg-surface text-text-primary shadow-sm' 
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Annual
            <span className="ml-1 text-xs bg-accent text-white px-1.5 py-0.5 rounded">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const Icon = plan.icon
          const monthlyPrice = plan.price
          const annualPrice = Math.round(plan.price * 12 * 0.8) // 20% discount
          const displayPrice = isAnnual ? annualPrice / 12 : monthlyPrice

          return (
            <Card 
              key={plan.id}
              className={`relative ${
                plan.popular 
                  ? 'border-accent shadow-lg scale-105' 
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Icon className={`h-12 w-12 ${
                    plan.popular ? 'text-accent' : 'text-primary'
                  }`} />
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <p className="text-text-secondary">{plan.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Pricing */}
                <div className="text-center">
                  <div className="text-3xl font-bold text-text-primary">
                    {plan.price === 0 ? 'Free' : formatCurrency(displayPrice)}
                  </div>
                  {plan.price > 0 && (
                    <div className="text-text-secondary">
                      per month{isAnnual && ', billed annually'}
                    </div>
                  )}
                  {isAnnual && plan.price > 0 && (
                    <div className="text-sm text-accent">
                      Save {formatCurrency(monthlyPrice - displayPrice)}/month
                    </div>
                  )}
                </div>

                {/* Token Allowance */}
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-text-primary">
                    {formatNumber(plan.tokenAllowance)} tokens
                  </div>
                  <div className="text-sm text-text-secondary">monthly allowance</div>
                  <div className="text-sm text-text-secondary mt-1">
                    {formatCurrency(plan.overageRate)}/token overage
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-text-primary">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={loading && selectedPlan === plan.id}
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {loading && selectedPlan === plan.id 
                    ? 'Processing...' 
                    : plan.price === 0 
                      ? 'Get Started Free'
                      : 'Subscribe Now'
                  }
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-text-primary mb-8">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              What happens when I exceed my token limit?
            </h3>
            <p className="text-text-secondary text-sm">
              You'll be charged for overage tokens at the rate specified in your plan. 
              We'll send you alerts when you approach your limit.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              Can I change plans at any time?
            </h3>
            <p className="text-text-secondary text-sm">
              Yes, you can upgrade or downgrade your plan at any time. 
              Changes take effect at the start of your next billing cycle.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              Do unused tokens roll over?
            </h3>
            <p className="text-text-secondary text-sm">
              No, unused tokens don't roll over to the next month. 
              Your token allowance resets at the beginning of each billing cycle.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              Is there a free trial?
            </h3>
            <p className="text-text-secondary text-sm">
              Our Starter plan is completely free and includes 10,000 tokens per month. 
              No credit card required to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}