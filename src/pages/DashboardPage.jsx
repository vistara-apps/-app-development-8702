import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import NotificationBanner from '../components/ui/NotificationBanner'
import ProgressBar from '../components/ProgressBar'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  AlertTriangle,
  CheckCircle 
} from 'lucide-react'
import { formatCurrency, formatNumber, calculateUsagePercentage } from '../lib/utils'

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState({
    currentPlan: {
      name: 'Pro Plan',
      price: 2900, // $29.00
      tokenAllowance: 100000,
      usageConsumed: 75000,
      overageRate: 10, // $0.10 per token
    },
    monthlyStats: {
      revenue: 450000, // $4,500.00
      subscribers: 156,
      usageGrowth: 12.5,
      overageRevenue: 89000, // $890.00
    },
    recentActivity: [
      { id: 1, type: 'usage', description: 'Used 2,500 tokens', time: '2 hours ago' },
      { id: 2, type: 'billing', description: 'Overage charge of $45.00', time: '1 day ago' },
      { id: 3, type: 'plan', description: 'Upgraded to Pro Plan', time: '3 days ago' },
    ],
    alerts: [
      {
        id: 1,
        type: 'warning',
        title: 'Usage Alert',
        message: 'You\'ve used 75% of your monthly token allowance.',
      },
    ],
  })

  const usagePercentage = calculateUsagePercentage(
    dashboardData.currentPlan.usageConsumed,
    dashboardData.currentPlan.tokenAllowance
  )

  const remainingTokens = dashboardData.currentPlan.tokenAllowance - dashboardData.currentPlan.usageConsumed

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">
          Monitor your subscription usage and performance
        </p>
      </div>

      {/* Alerts */}
      {dashboardData.alerts.map((alert) => (
        <NotificationBanner
          key={alert.id}
          type={alert.type}
          title={alert.title}
          message={alert.message}
        />
      ))}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Monthly Revenue</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatCurrency(dashboardData.monthlyStats.revenue)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Active Subscribers</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatNumber(dashboardData.monthlyStats.subscribers)}
                </p>
              </div>
              <Users className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Usage Growth</p>
                <p className="text-2xl font-bold text-text-primary">
                  +{dashboardData.monthlyStats.usageGrowth}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Overage Revenue</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatCurrency(dashboardData.monthlyStats.overageRevenue)}
                </p>
              </div>
              <Activity className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Plan Usage */}
        <Card>
          <CardHeader>
            <CardTitle>Current Plan Usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">{dashboardData.currentPlan.name}</span>
              <span className="text-text-secondary">
                {formatCurrency(dashboardData.currentPlan.price)}/month
              </span>
            </div>

            <ProgressBar
              value={dashboardData.currentPlan.usageConsumed}
              max={dashboardData.currentPlan.tokenAllowance}
              color={usagePercentage >= 90 ? 'danger' : usagePercentage >= 75 ? 'warning' : 'primary'}
            />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Remaining tokens:</span>
                <span className="font-medium">
                  {formatNumber(remainingTokens)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Overage rate:</span>
                <span className="font-medium">
                  {formatCurrency(dashboardData.currentPlan.overageRate)}/token
                </span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <Link
                to="/usage"
                className="text-sm text-primary hover:underline"
              >
                View detailed usage →
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {activity.type === 'usage' && (
                      <Activity className="h-5 w-5 text-blue-500" />
                    )}
                    {activity.type === 'billing' && (
                      <DollarSign className="h-5 w-5 text-green-500" />
                    )}
                    {activity.type === 'plan' && (
                      <CheckCircle className="h-5 w-5 text-accent" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-primary">{activity.description}</p>
                    <p className="text-xs text-text-secondary">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t mt-4">
              <Link
                to="/billing"
                className="text-sm text-primary hover:underline"
              >
                View all activity →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/plans"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h3 className="font-medium text-text-primary">Upgrade Plan</h3>
              <p className="text-sm text-text-secondary mt-1">
                Get more tokens and features
              </p>
            </Link>
            <Link
              to="/usage"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h3 className="font-medium text-text-primary">Monitor Usage</h3>
              <p className="text-sm text-text-secondary mt-1">
                Track your token consumption
              </p>
            </Link>
            <Link
              to="/billing"
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h3 className="font-medium text-text-primary">View Billing</h3>
              <p className="text-sm text-text-secondary mt-1">
                Check invoices and payments
              </p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}