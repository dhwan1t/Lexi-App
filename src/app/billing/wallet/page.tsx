'use client'

import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp, Flame, Plus } from 'lucide-react'

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
        {/* Page Header */}
        <div className="text-center mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Lexi Wallet
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Manage your balance, credits, and rewards.
            </p>
          </motion.div>
        </div>

        {/* Wallet Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10"
        >
          <Card className="p-6 sm:p-8 shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Wallet className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Your Wallet Summary
                </CardTitle>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-5 pb-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Balance */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">💰</span>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Balance</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">₹0.00</p>
                </div>

                {/* Credits */}
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 p-4 rounded-xl border border-purple-200 dark:border-purple-800">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Credits</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">0</p>
                </div>

                {/* Streak Bonus */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-4 rounded-xl border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Streak Bonus</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">0</p>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="pt-4">
              <Button 
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 px-6 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                size="lg"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Credits
              </Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Recent Transactions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-full"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Recent Transactions
          </h2>
          <Card className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
                <Wallet className="h-8 w-8 text-gray-400 dark:text-gray-500" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-base">
                No transactions yet. Start using Lexi to earn credits!
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Credits can be earned through daily streaks, contests, and premium features.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

