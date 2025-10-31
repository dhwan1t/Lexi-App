'use client'

import { motion } from 'framer-motion'

interface ChatBubbleProps {
  message: string
  isUser: boolean
}

export default function ChatBubble({ message, isUser }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`rounded-xl px-4 py-2 max-w-[75%] ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-800'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message}</p>
      </div>
    </motion.div>
  )
}

