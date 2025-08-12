import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import ProgressBar from '../components/ProgressBar'
import NotificationBanner from '../components/ui/NotificationBanner'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import { Activity, TrendingUp, AlertTriangle, Calendar } from 'lucide-react'
import { formatNumber, formatDate, calculateUsagePercentage } from '../lib/utils'

// Mock data for charts
const dailyUsageData = [
  { date: '2024-01-01', tokens: 2500 },
  { date: '2024-01-02', tokens: 3200 },
  { date: '2024-01-03', tokens: 1800 },
  { date: '2024-01-04', tokens: 4100 },
  { date: '2024-01-05', tokens: 2900 },
  { date: '2024-01-06', tokens: 3500 },
  { date: '2024-01-07', tokens: 2100 },
]

const monthlyUsageData = [
  { month: 'Oct 2023', tokens: 85000 },
  { month: 'Nov 2023', tokens: 92000 },
  { month: 'Dec 2023', tokens: 78000 },
  { month: 'Jan 2024', tokens: 105000 },
  { month: 'Feb 2024', tokens: 110000 },
  { month: 'Mar 2024', tokens: 95000 },
]

export default function UsagePage() {
  const [timeframe, setTimeframe] = useState('daily')
  
  const currentUsage = {
    tokensUsed: 75000,
    tokenLimit: 100000,
    overageTokens: 0,
    projectedUsage: 95000,
    averageDailyUsage: 2500,
    daysRemaining: 10,
  }

  const usagePercentage = calculateUsagePercentage(currentUsage.tokensUsed, currentUsage.tokenLimit)
  const isNearLimit = usagePercentage >= 75
  const projectedOverage = Math.max(currentUsage.projectedUsage - currentUsage.tokenLimit, 0)

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Usage Tracking</h1>
        <p className="text-text-secondary mt-1">
          Monitor your token consumption and optimize your usage
        </p>
      </div>

      {/* Usage Alerts */}
      {isNearLimit && (
        <NotificationBanner
          type="warning"
          title="Usage Alert"
          message={`You've used ${usagePercentage.toFixed(1)}% of your monthly token allowance. Consider upgrading your plan or monitoring usage more closely.`}
        />
      )}

      {projectedOverage > 0 && (
        <NotificationBanner
          type="info"
          title="Projected Overage"
          message={`Based on current usage, you may exceed your limit by ${formatNumber(projectedOverage)} tokens this month.`}
        />
      )}

      {/* Current Usage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Tokens Used</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatNumber(currentUsage.tokensUsed)}
                </p>
              </div>
              <Activity className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Usage Percentage</p>
                <p className="text-2xl font-bold text-text-primary">
                  {usagePercentage.toFixed(1)}%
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
                <p className="text-sm font-medium text-text-secondary">Daily Average</p>
                <p className="text-2xl font-bold text-text-primary">
                  {formatNumber(currentUsage.averageDailyUsage)}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Days Remaining</p>
                <p className="text-2xl font-bold text-text-primary">
                  {currentUsage.daysRemaining}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Usage Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Usage Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <ProgressBar
              value={currentUsage.tokensUsed}
              max={currentUsage.tokenLimit}
              color={usagePercentage >= 90 ? 'danger' : usagePercentage >= 75 ? 'warning' : 'primary'}
              className="mb-4"
            />

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Tokens remaining</span>
                <span className="font-medium">
                  {formatNumber(currentUsage.tokenLimit - currentUsage.tokensUsed)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Projected total usage</span>
                <span className="font-medium">
                  {formatNumber(currentUsage.projectedUsage)}
                </span>
              </div>
              {projectedOverage > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Projected overage</span>
                  <span className="font-medium text-yellow-600">
                    {formatNumber(projectedOverage)} tokens
                  </span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-text-secondary">
                Based on your current usage pattern, you're on track to use{' '}
                <span className="font-medium">{formatNumber(currentUsage.projectedUsage)}</span>{' '}
                tokens this month.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Usage Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Usage Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">API Calls</span>
                <div className="text-right">
                  <div className="font-medium">45,000 tokens</div>
                  <div className="text-xs text-text-secondary">60% of usage</div>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Text Processing</span>
                <div className="text-right">
                  <div className="font-medium">20,000 tokens</div>
                  <div className="text-xs text-text-secondary">27% of usage</div>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Data Analysis</span>
                <div className="text-right">
                  <div className="font-medium">10,000 tokens</div>
                  <div className="text-xs text-text-secondary">13% of usage</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Charts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Usage Analytics</CardTitle>
            <Tabs defaultValue="daily">
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              <TabsContent value="daily">
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dailyUsageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 12 }}
                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip 
                        labelFormatter={(value) => formatDate(value)}
                        formatter={(value) => [formatNumber(value), 'Tokens']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="tokens" 
                        stroke="#22c55e" 
                        strokeWidth={2}
                        dot={{ fill: '#22c55e' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </TabsContent>
              <TabsContent value="monthly">
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyUsageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(value) => [formatNumber(value), 'Tokens']} />
                      <Bar dataKey="tokens" fill="#22c55e" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          {/* Chart content is handled by tabs above */}
        </CardContent>
      </Card>

      {/* Usage Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Optimization Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">Optimize API Calls</h3>
              <p className="text-sm text-text-secondary">
                Batch multiple requests together and implement caching to reduce token consumption.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">Monitor Peak Usage</h3>
              <p className="text-sm text-text-secondary">
                Identify usage spikes and consider spreading workloads across different times.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">Set Usage Alerts</h3>
              <p className="text-sm text-text-secondary">
                Configure alerts at 50%, 75%, and 90% to stay informed about your consumption.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-text-primary mb-2">Plan Ahead</h3>
              <p className="text-sm text-text-secondary">
                Consider upgrading your plan before hitting limits to avoid overage charges.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}