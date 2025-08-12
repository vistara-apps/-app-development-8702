import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import { 
  Download, 
  CreditCard, 
  Calendar, 
  DollarSign,
  ExternalLink,
  FileText 
} from 'lucide-react'
import { formatCurrency, formatDate } from '../lib/utils'

// Mock billing data
const billingData = {
  currentPeriod: {
    start: '2024-01-01',
    end: '2024-01-31',
    baseFee: 2900, // $29.00
    usageCharges: 1250, // $12.50
    total: 4150, // $41.50
    status: 'current',
  },
  paymentMethod: {
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    expiryMonth: 12,
    expiryYear: 2025,
  },
  invoices: [
    {
      id: 'inv_001',
      date: '2024-01-01',
      amount: 4150,
      status: 'paid',
      description: 'Pro Plan + Usage Overages',
      pdfUrl: '#',
    },
    {
      id: 'inv_002',
      date: '2023-12-01',
      amount: 2900,
      status: 'paid',
      description: 'Pro Plan',
      pdfUrl: '#',
    },
    {
      id: 'inv_003',
      date: '2023-11-01',
      amount: 3580,
      status: 'paid',
      description: 'Pro Plan + Usage Overages',
      pdfUrl: '#',
    },
  ],
  upcomingCharges: [
    {
      description: 'Pro Plan (Feb 2024)',
      amount: 2900,
      date: '2024-02-01',
    },
    {
      description: 'Estimated Usage Overages',
      amount: 890,
      date: '2024-02-01',
    },
  ],
}

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleDownloadInvoice = (invoiceId) => {
    // In a real app, this would download the PDF
    console.log('Downloading invoice:', invoiceId)
    alert('Invoice download started')
  }

  const handleUpdatePaymentMethod = () => {
    // In a real app, this would redirect to Stripe's update payment method flow
    console.log('Updating payment method')
    alert('Redirecting to update payment method')
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Billing & Invoices</h1>
        <p className="text-text-secondary mt-1">
          Manage your subscription, payments, and billing history
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="payment">Payment Method</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Current Billing Period */}
          <Card>
            <CardHeader>
              <CardTitle>Current Billing Period</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-text-primary mb-4">Billing Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Period</span>
                      <span className="font-medium">
                        {formatDate(billingData.currentPeriod.start)} - {formatDate(billingData.currentPeriod.end)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Base subscription</span>
                      <span className="font-medium">
                        {formatCurrency(billingData.currentPeriod.baseFee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Usage charges</span>
                      <span className="font-medium">
                        {formatCurrency(billingData.currentPeriod.usageCharges)}
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-lg">
                        {formatCurrency(billingData.currentPeriod.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-text-primary mb-4">Next Billing Date</h3>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="h-8 w-8 text-accent" />
                    <div>
                      <div className="font-medium">February 1, 2024</div>
                      <div className="text-sm text-text-secondary">
                        Estimated: {formatCurrency(
                          billingData.upcomingCharges.reduce((sum, charge) => sum + charge.amount, 0)
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Charges */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Charges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {billingData.upcomingCharges.map((charge, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium">{charge.description}</div>
                      <div className="text-sm text-text-secondary">
                        Due: {formatDate(charge.date)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatCurrency(charge.amount)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          {/* Invoice History */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {billingData.invoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <FileText className="h-8 w-8 text-gray-400" />
                      <div>
                        <div className="font-medium">{invoice.description}</div>
                        <div className="text-sm text-text-secondary">
                          {formatDate(invoice.date)} • {invoice.id}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(invoice.amount)}</div>
                        <div className={`text-sm ${
                          invoice.status === 'paid' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {invoice.status === 'paid' ? 'Paid' : 'Pending'}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadInvoice(invoice.id)}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <CreditCard className="h-8 w-8 text-gray-400" />
                  <div>
                    <div className="font-medium">
                      {billingData.paymentMethod.brand} ending in {billingData.paymentMethod.last4}
                    </div>
                    <div className="text-sm text-text-secondary">
                      Expires {billingData.paymentMethod.expiryMonth}/{billingData.paymentMethod.expiryYear}
                    </div>
                  </div>
                </div>
                <Button variant="outline" onClick={handleUpdatePaymentMethod}>
                  Update
                </Button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Secure Payment Processing</h4>
                <p className="text-sm text-blue-800">
                  Your payment information is securely processed by Stripe. We never store your full card details on our servers.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Billing Address */}
          <Card>
            <CardHeader>
              <CardTitle>Billing Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div>John Doe</div>
                <div>123 Main Street</div>
                <div>San Francisco, CA 94102</div>
                <div>United States</div>
              </div>
              <Button variant="outline" className="mt-4">
                Update Address
              </Button>
            </CardContent>
          </Card>

          {/* Billing Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Billing Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Invoices</div>
                    <div className="text-sm text-text-secondary">
                      Receive invoices and payment confirmations via email
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Usage Alerts</div>
                    <div className="text-sm text-text-secondary">
                      Get notified when approaching billing limits
                    </div>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}