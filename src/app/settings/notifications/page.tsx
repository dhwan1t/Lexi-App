'use client'

import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Bell, Mail, TrendingUp, FileText } from 'lucide-react'
import { useState } from 'react'

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState({
    email: true,
    progress: true,
    weekly: false,
    marketing: false,
  })

  const [hasChanges, setHasChanges] = useState(false)

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
    setHasChanges(true)
  }

  const handleSave = () => {
    // Simulate save action
    console.log('Saving settings:', settings)
    setHasChanges(false)
    // You could add a toast notification here
  }

  const notificationOptions = [
    {
      key: 'email' as const,
      title: 'Email Notifications',
      description: 'Receive important updates and announcements via email',
      icon: Mail,
      color: 'blue',
    },
    {
      key: 'progress' as const,
      title: 'Progress Updates',
      description: 'Get notified about your learning milestones and achievements',
      icon: TrendingUp,
      color: 'green',
    },
    {
      key: 'weekly' as const,
      title: 'Weekly Reports',
      description: 'Receive a summary of your weekly activity and progress',
      icon: FileText,
      color: 'purple',
    },
    {
      key: 'marketing' as const,
      title: 'Marketing & Promotions',
      description: 'Stay updated on new features, tips, and special offers',
      icon: Bell,
      color: 'orange',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Notification Settings
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Control how Lexi keeps you updated.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Bell className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Manage Notifications
                </CardTitle>
              </div>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Choose which notifications you'd like to receive
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {notificationOptions.map(({ key, title, description, icon: Icon, color }, index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                  className="flex items-start justify-between gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex gap-4 flex-1">
                    <div className={`flex-shrink-0 p-2 rounded-lg ${
                      color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                      color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                      color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                      'bg-orange-100 dark:bg-orange-900/30'
                    }`}>
                      <Icon className={`h-5 w-5 ${
                        color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                        color === 'green' ? 'text-green-600 dark:text-green-400' :
                        color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                        'text-orange-600 dark:text-orange-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-shrink-0 ${
                      settings[key] ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                    role="switch"
                    aria-checked={settings[key]}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </motion.div>
              ))}
            </CardContent>

            <CardFooter className="pt-6 flex justify-between items-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {hasChanges ? 'You have unsaved changes' : 'All changes saved'}
              </p>
              <Button
                onClick={handleSave}
                disabled={!hasChanges}
                className={`rounded-xl px-6 font-semibold ${
                  hasChanges
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                }`}
              >
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8"
        >
          <Card className="p-6 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-900 dark:text-blue-300">
              <strong>Note:</strong> You can change these settings anytime. Some notifications are required for account security and cannot be disabled.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

