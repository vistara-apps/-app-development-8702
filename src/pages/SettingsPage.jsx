import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { Input, InputGroup } from '../components/ui/Input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import Modal from '../components/ui/Modal'
import { useAuth } from '../contexts/AuthContext'
import { 
  User, 
  Bell, 
  Shield, 
  Trash2, 
  Key,
  Mail,
  Smartphone 
} from 'lucide-react'

export default function SettingsPage() {
  const { user, signOut } = useAuth()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Doe',
      email: user?.email || '',
      company: 'Acme Corp',
    },
    notifications: {
      usageAlerts: true,
      billingNotifications: true,
      securityAlerts: true,
      marketingEmails: false,
    },
    security: {
      twoFactorEnabled: false,
    },
  })

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Profile updated successfully')
    } catch (error) {
      alert('Error updating profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveNotifications = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Notification settings updated')
    } catch (error) {
      alert('Error updating settings')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAccount = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      await signOut()
      alert('Account deleted successfully')
    } catch (error) {
      alert('Error deleting account')
    } finally {
      setLoading(false)
      setShowDeleteModal(false)
    }
  }

  const updateProfile = (field, value) => {
    setSettings(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }))
  }

  const updateNotification = (field, value) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value,
      },
    }))
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Profile Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputGroup label="Full Name">
                <Input
                  value={settings.profile.name}
                  onChange={(e) => updateProfile('name', e.target.value)}
                  placeholder="Enter your full name"
                />
              </InputGroup>

              <InputGroup label="Email Address">
                <Input
                  type="email"
                  value={settings.profile.email}
                  onChange={(e) => updateProfile('email', e.target.value)}
                  placeholder="Enter your email"
                />
              </InputGroup>

              <InputGroup label="Company (Optional)">
                <Input
                  value={settings.profile.company}
                  onChange={(e) => updateProfile('company', e.target.value)}
                  placeholder="Enter your company name"
                />
              </InputGroup>

              <Button onClick={handleSaveProfile} disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Usage Alerts</div>
                    <div className="text-sm text-text-secondary">
                      Get notified when you reach 75% and 90% of your token limit
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications.usageAlerts}
                    onChange={(e) => updateNotification('usageAlerts', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Billing Notifications</div>
                    <div className="text-sm text-text-secondary">
                      Receive invoices and payment confirmations
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications.billingNotifications}
                    onChange={(e) => updateNotification('billingNotifications', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Security Alerts</div>
                    <div className="text-sm text-text-secondary">
                      Important security updates and login notifications
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications.securityAlerts}
                    onChange={(e) => updateNotification('securityAlerts', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Marketing Emails</div>
                    <div className="text-sm text-text-secondary">
                      Product updates, tips, and promotional content
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications.marketingEmails}
                    onChange={(e) => updateNotification('marketingEmails', e.target.checked)}
                    className="h-4 w-4"
                  />
                </div>
              </div>

              <Button onClick={handleSaveNotifications} disabled={loading}>
                {loading ? 'Saving...' : 'Save Preferences'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Account Security</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Key className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">Password</div>
                      <div className="text-sm text-text-secondary">
                        Last changed 3 months ago
                      </div>
                    </div>
                  </div>
                  <Button variant="outline">Change Password</Button>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">Two-Factor Authentication</div>
                      <div className="text-sm text-text-secondary">
                        {settings.security.twoFactorEnabled ? 'Enabled' : 'Not enabled'}
                      </div>
                    </div>
                  </div>
                  <Button variant="outline">
                    {settings.security.twoFactorEnabled ? 'Disable' : 'Enable'}
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="font-medium">Email Verification</div>
                      <div className="text-sm text-green-600">Verified</div>
                    </div>
                  </div>
                  <Button variant="outline" disabled>
                    Verified
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-red-900">Delete Account</div>
                    <div className="text-sm text-red-700">
                      Permanently delete your account and all associated data
                    </div>
                  </div>
                  <Button 
                    variant="destructive"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Billing Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium mb-2">Current Plan</h3>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Pro Plan</div>
                      <div className="text-sm text-text-secondary">$29.00/month</div>
                    </div>
                    <Button variant="outline">Change Plan</Button>
                  </div>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium mb-2">Usage Caps</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Monthly token limit</span>
                      <span>100,000 tokens</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Overage rate</span>
                      <span>$0.10 per token</span>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-3">
                    Adjust Limits
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete Account Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
        variant="confirmation"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Are you sure you want to delete your account? This action cannot be undone.
            All your data, including subscription history and usage records, will be permanently deleted.
          </p>
          <div className="flex space-x-3">
            <Button
              variant="destructive"
              onClick={handleDeleteAccount}
              disabled={loading}
            >
              {loading ? 'Deleting...' : 'Delete Account'}
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}