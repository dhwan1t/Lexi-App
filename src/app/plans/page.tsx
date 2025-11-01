'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, Zap, Crown, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { useUserStore } from '@/store/userStore'
import { PLAN_DETAILS } from '@/utils/planHelpers'

const plans = [
  {
    id: 'base',
    name: 'Base',
    subtitle: 'Basic access for all learners',
    price: '₹0',
    period: 'forever',
    usage: '5 lessons/day',
    icon: Star,
    features: [
      '1 voice available',
      'Lexend font only',
      '1 contest per week',
      '3 Lexi-Mate messages/day',
      'Streak: 30 days → +300 credits',
    ],
    buttonText: 'Active Plan',
    buttonStyle: 'gray',
    highlighted: false,
  },
  {
    id: 'plus',
    name: 'Plus',
    subtitle: 'Smarter tools for serious readers',
    price: '₹999',
    period: '/month',
    usage: '60 mins/day usage',
    icon: Zap,
    features: [
      'Unlimited lessons (60 mins/day)',
      '3 AI voices',
      'All dyslexia-friendly fonts',
      '5 contests per day',
      'Streak: 30 days → +700 credits',
    ],
    buttonText: 'Upgrade to Plus',
    buttonStyle: 'purple',
    highlighted: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Unlimited access for educators and mentors',
    price: '₹1499',
    period: '/month',
    usage: 'Fully unlimited',
    icon: Crown,
    features: [
      'Unlimited usage',
      'All AI voices',
      'Unlimited contests',
      'One-to-one mentor guidance',
      'Streak: 30 days → +1000 credits',
    ],
    buttonText: 'Go Premium',
    buttonStyle: 'yellow',
    highlighted: true,
  },
]

export default function PlansPage() {
  const { userPlan, setUserPlan } = useUserStore()
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4"
          >
            Choose Your Plan
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-300"
          >
            Unlock smarter reading with Lexi Premium.
          </motion.p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon
            const isActivePlan = userPlan === plan.id
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.3, 
                  delay: index * 0.1,
                }}
                whileHover={{ scale: 1.03 }}
                className="h-full"
              >
                <Card 
                  className={`h-full flex flex-col rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                    isActivePlan
                      ? 'border-2 border-green-400 ring-2 ring-green-300/50 dark:border-green-500 dark:ring-green-400/50'
                      : plan.highlighted 
                      ? 'border-2 border-yellow-400 ring-2 ring-yellow-300/50 dark:border-yellow-500 dark:ring-yellow-400/50' 
                      : 'border border-gray-200 dark:border-gray-700'
                  } bg-white dark:bg-gray-800`}
                >
                  <CardHeader className="pb-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl ${
                        plan.buttonStyle === 'yellow' 
                          ? 'bg-yellow-100 dark:bg-yellow-900/30' 
                          : plan.buttonStyle === 'purple'
                          ? 'bg-purple-100 dark:bg-purple-900/30'
                          : 'bg-gray-100 dark:bg-gray-700'
                      }`}>
                        <IconComponent className={`h-6 w-6 ${
                          plan.buttonStyle === 'yellow' 
                            ? 'text-yellow-600 dark:text-yellow-400' 
                            : plan.buttonStyle === 'purple'
                            ? 'text-purple-600 dark:text-purple-400'
                            : 'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                      {isActivePlan ? (
                        <motion.span 
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
                        >
                          Active Plan
                        </motion.span>
                      ) : plan.highlighted && (
                        <motion.span 
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"
                        >
                          Popular
                        </motion.span>
                      )}
                    </div>
                    
                    <div>
                      <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
                        {plan.name}
                      </CardTitle>
                      <CardDescription className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">
                        {plan.subtitle}
                      </CardDescription>
                    </div>
                    
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100">
                          {plan.price}
                        </span>
                        {plan.period && (
                          <span className="text-base text-gray-600 dark:text-gray-400">{plan.period}</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 font-medium">
                        {plan.usage}
                      </p>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-grow pb-6">
                    <ul className="space-y-3 sm:space-y-4">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 dark:text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  
                  <CardFooter className="pt-6">
                    {isActivePlan ? (
                      <Button 
                        className="w-full bg-green-100 hover:bg-green-100 cursor-default text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-xl font-semibold"
                        size="lg"
                        disabled
                      >
                        Active Plan
                      </Button>
                    ) : plan.buttonStyle === 'gray' && (
                      <Button 
                        onClick={() => {
                          setUserPlan('base')
                          window.location.reload()
                        }}
                        className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-xl font-semibold"
                        size="lg"
                      >
                        {plan.buttonText}
                      </Button>
                    )}
                    
                    {!isActivePlan && plan.buttonStyle === 'purple' && (
                      <motion.div 
                        className="w-full"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button 
                          onClick={() => {
                            setUserPlan('plus')
                            window.location.reload()
                          }}
                          className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-purple-300/50 dark:hover:shadow-purple-500/50 transition-all duration-300"
                          size="lg"
                        >
                          {plan.buttonText}
                        </Button>
                      </motion.div>
                    )}
                    
                    {!isActivePlan && plan.buttonStyle === 'yellow' && (
                      <motion.div 
                        className="w-full relative"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="absolute inset-0 rounded-xl bg-yellow-400 dark:bg-yellow-500 blur-md"
                          animate={{ 
                            opacity: [0.5, 0.8, 0.5],
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        <Button 
                          onClick={() => {
                            setUserPlan('premium')
                            window.location.reload()
                          }}
                          className="w-full relative bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-black font-semibold rounded-xl shadow-lg hover:shadow-yellow-300/50 dark:hover:shadow-yellow-500/50 hover:ring-2 hover:ring-yellow-300 dark:hover:ring-yellow-400 transition-all duration-300 animate-pulse"
                          size="lg"
                        >
                          {plan.buttonText}
                        </Button>
                      </motion.div>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Info Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center space-y-4 max-w-2xl mx-auto"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              All plans include
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center justify-center sm:justify-start">
                <Check className="h-4 w-4 text-green-500 dark:text-green-400 mr-2" />
                Basic learning features
              </div>
              <div className="flex items-center justify-center sm:justify-start">
                <Check className="h-4 w-4 text-green-500 dark:text-green-400 mr-2" />
                Community access
              </div>
              <div className="flex items-center justify-center sm:justify-start">
                <Check className="h-4 w-4 text-green-500 dark:text-green-400 mr-2" />
                Mobile & desktop sync
              </div>
              <div className="flex items-center justify-center sm:justify-start">
                <Check className="h-4 w-4 text-green-500 dark:text-green-400 mr-2" />
                Regular updates
              </div>
            </div>
          </div>
          
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Cancel anytime. No hidden fees. All prices in Indian Rupees.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
