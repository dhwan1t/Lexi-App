'use client'

import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { HelpCircle, Mail, MessageSquare } from 'lucide-react'
import Link from 'next/link'

const helpCards = [
  {
    title: 'FAQs',
    desc: 'Find answers to common questions.',
    icon: HelpCircle,
    href: '#faqs',
    color: 'blue',
  },
  {
    title: 'Contact Support',
    desc: 'Reach out for personalized help.',
    icon: Mail,
    href: '#support',
    color: 'green',
  },
  {
    title: 'Feedback',
    desc: 'Share ideas to improve Lexi.',
    icon: MessageSquare,
    href: '#feedback',
    color: 'purple',
  },
]

export default function HelpPage() {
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
            Need Help?
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            We're here to make your Lexi experience smooth and easy.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {helpCards.map(({ title, desc, icon: Icon, href, color }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="h-full flex flex-col p-6 shadow-lg rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center pb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-4 ${
                    color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                    'bg-purple-100 dark:bg-purple-900/30'
                  }`}>
                    <Icon className={`w-8 h-8 ${
                      color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                      color === 'green' ? 'text-green-600 dark:text-green-400' :
                      'text-purple-600 dark:text-purple-400'
                    }`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center pb-6">
                  <CardDescription className="text-base text-gray-600 dark:text-gray-400">
                    {desc}
                  </CardDescription>
                </CardContent>
                <CardFooter className="flex justify-center pt-4">
                  <Link href={href} className="w-full">
                    <Button className={`w-full rounded-xl font-semibold ${
                      color === 'blue' ? 'bg-blue-600 hover:bg-blue-700' :
                      color === 'green' ? 'bg-green-600 hover:bg-green-700' :
                      'bg-purple-600 hover:bg-purple-700'
                    } text-white`}>
                      Open
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Card className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              For urgent issues, please email us at <span className="font-semibold text-blue-600 dark:text-blue-400">support@lexi.com</span>
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

