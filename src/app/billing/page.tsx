'use client'

import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, Receipt, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const billingCards = [
  {
    title: 'Plans',
    desc: 'View and manage your subscription plans.',
    icon: CreditCard,
    href: '/plans',
    color: 'purple',
  },
  {
    title: 'Wallet',
    desc: 'Check your balance, credits, and rewards.',
    icon: Wallet,
    href: '/billing/wallet',
    color: 'blue',
  },
  {
    title: 'History',
    desc: 'Review past transactions and invoices.',
    icon: Receipt,
    href: '/billing/history',
    color: 'green',
  },
]

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Billing Overview
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Manage your subscriptions, payments, and invoices.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {billingCards.map(({ title, desc, icon: Icon, href, color }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <Link href={href} className="block h-full">
                <Card className="h-full flex flex-col p-6 shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardHeader className="pb-4">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 ${
                      color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                      color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                      'bg-green-100 dark:bg-green-900/30'
                    }`}>
                      <Icon className={`w-7 h-7 ${
                        color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                        color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                        'text-green-600 dark:text-green-400'
                      }`} />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow pb-6">
                    <CardDescription className="text-base text-gray-600 dark:text-gray-400">
                      {desc}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-4">
                    <div className="flex items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Current Plan Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-12"
        >
          <Card className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Current Plan: Base
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You're currently on the Base plan. Upgrade for more features!
                </p>
              </div>
              <Link href="/plans">
                <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl px-6 font-semibold">
                  Upgrade Now
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

