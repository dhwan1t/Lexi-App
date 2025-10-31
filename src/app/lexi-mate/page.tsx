'use client'

import { useState, useEffect, useRef } from 'react'
import ChatBubble from '@/components/lexi-mate/ChatBubble'
import { generateBotResponse } from '@/lib/sentiment'
import { Send, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

interface Message {
  text: string
  isUser: boolean
  timestamp: Date
}

const STORAGE_KEY = 'lexiMateChatHistory'

export default function LexiMatePage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load chat history from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem(STORAGE_KEY)
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages)
        setMessages(
          parsed.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }))
        )
      } catch (error) {
        console.error('Failed to load chat history:', error)
      }
    } else {
      // Welcome message for new users
      const welcomeMessage: Message = {
        text: "Hi there! I'm Lexi-Mate, your friendly emotional support companion. How are you feeling today?",
        isUser: false,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }, [])

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    }
  }, [messages])

  // Scroll to bottom when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      text: input.trim(),
      isUser: true,
      timestamp: new Date(),
    }

    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')

    // Generate bot response after a short delay
    setTimeout(() => {
      const botResponse: Message = {
        text: generateBotResponse(userMessage.text),
        isUser: false,
        timestamp: new Date(),
      }
      setMessages([...newMessages, botResponse])
    }, 500)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your chat history?')) {
      localStorage.removeItem(STORAGE_KEY)
      const welcomeMessage: Message = {
        text: "Hi there! I'm Lexi-Mate, your friendly emotional support companion. How are you feeling today?",
        isUser: false,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back button */}
        <Link href="/">
          <Button variant="ghost" className="mb-6" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 font-lexend text-gray-900">
            Lexi-Mate 💙
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Your Support Space
          </h2>
          <p className="text-sm text-gray-500">
            Your messages are private and stored only on this device.
          </p>
        </motion.div>

        {/* Chat Window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mb-4"
        >
          <div className="h-[70vh] overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message, index) => (
              <ChatBubble
                key={index}
                message={message.text}
                isUser={message.isUser}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="border-t border-gray-200 p-4 bg-white flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Message input"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Clear History Button */}
        <div className="text-center">
          <button
            onClick={handleClearHistory}
            className="text-sm text-gray-500 hover:text-gray-700 underline transition-colors"
          >
            Clear Chat History
          </button>
        </div>
      </main>
    </div>
  )
}

