import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Check, ArrowRight, Zap, Star, Crown } from 'lucide-react'
import { formatCurrency } from '../lib/utils'

const onboardingSteps = [
  {
    id: 'welcome',
    title: 'Welcome to StripeSubscriptionSuite',
    description: 'Let\'s get you set up with the perfect subscription plan for your needs.',
  },
  {
    id: 'plan',
    title: 'Choose Your Plan',
    description: 'Select a plan that fits your expected token usage.',
  },
  {
    id: 'setup',
    title: 'Complete Setup',
    description: 'Configure your preferences and start using the platform.',
  },
]

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    tokenAllowance: 10000,
    icon: Zap,
    features: ['10,000 tokens/month', 'Basic analytics', 'Email support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 2900,
    tokenAllowance: 100000,
    icon: Star,
    features: ['100,000 tokens/month', 'Advanced analytics', 'Priority support', 'Usage alerts'],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 9900,
    tokenAllowance: 500000,
    icon: Crown,
    features: ['500,000 tokens/month', 'Real-time monitoring', 'Dedicated support', 'API access'],
  },
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [loading, setLoading] = useState(false)

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setLoading(true)
    try {
      // Simulate setup process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real app, this would:
      // 1. Create Stripe customer
      // 2. Subscribe to selected plan
      // 3. Set up usage tracking
      
      navigate('/dashboard')
    } catch (error) {
      console.error('Onboarding error:', error)
    } finally {
      setLoading(false)
    }
  }

  const currentStepData = onboardingSteps[currentStep]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {onboardingSteps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${
                  index <= currentStep ? 'text-accent' : 'text-gray-400'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-accent text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
                </div>
                {index < onboardingSteps.length - 1 && (
                  <div
                    className={`h-1 w-24 mx-4 ${
                      index < currentStep ? 'bg-accent' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{currentStepData.title}</CardTitle>
            <p className="text-text-secondary">{currentStepData.description}</p>
          </CardHeader>

          <CardContent>
            {currentStep === 0 && (
              <div className="text-center space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold mb-2">Usage Tracking</h3>
                    <p className="text-sm text-text-secondary">
                      Monitor your token consumption in real-time
                    </p>
                  </div>
                  <div className="p-6 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold mb-2">Smart Billing</h3>
                    <p className="text-sm text-text-secondary">
                      Automated overage management and optimization
                    </p>
                  </div>
                  <div className="p-6 border border-gray-200 rounded-lg">
                    <h3 className="font-semibold mb-2">Transparent Pricing</h3>
                    <p className="text-sm text-text-secondary">
                      Clear alerts and predictable billing
                    </p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                  const Icon = plan.icon
                  return (
                    <Card
                      key={plan.id}
                      className={`cursor-pointer transition-all ${
                        selectedPlan === plan.id
                          ? 'border-accent shadow-lg'
                          : 'border-gray-200 hover:border-gray-300'
                      } ${plan.popular ? 'ring-2 ring-accent ring-opacity-20' : ''}`}
                      onClick={() => setSelectedPlan(plan.id)}
                    >
                      {plan.popular && (
                        <div className="bg-accent text-white text-center py-1 text-sm font-medium">
                          Most Popular
                        </div>
                      )}
                      <CardContent className="p-6 text-center">
                        <Icon className="h-12 w-12 mx-auto mb-4 text-accent" />
                        <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                        <div className="text-2xl font-bold mb-4">
                          {plan.price === 0 ? 'Free' : formatCurrency(plan.price)}
                          {plan.price > 0 && <span className="text-sm text-text-secondary">/month</span>}
                        </div>
                        <div className="space-y-2 text-sm">
                          {plan.features.map((feature, index) => (
                            <div key={index} className="flex items-center justify-center space-x-2">
                              <Check className="h-4 w-4 text-accent" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">
                    You're all set! 🎉
                  </h3>
                  <p className="text-text-secondary">
                    Your account is being configured with the {plans.find(p => p.id === selectedPlan)?.name} plan.
                    You'll be redirected to your dashboard in a moment.
                  </p>
                </div>

                {loading && (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent"></div>
                    <span className="text-text-secondary">Setting up your account...</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>

          {currentStep < onboardingSteps.length - 1 ? (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={handleComplete} disabled={loading}>
              {loading ? 'Setting up...' : 'Complete Setup'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}