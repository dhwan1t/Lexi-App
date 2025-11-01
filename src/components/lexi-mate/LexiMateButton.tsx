'use client'

import { useState, useRef, useEffect } from 'react'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function LexiMateButton() {
  const [isExpanded, setIsExpanded] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsExpanded(false)
      }
    }

    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isExpanded])

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:bottom-8 md:right-8 z-50">
      <AnimatePresence>
        {!isExpanded ? (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsExpanded(true)}
            className="rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 shadow-lg hover:scale-105 transition-all duration-300 ease-in-out flex items-center gap-1.5 text-sm"
            aria-label="Open Lexi-Mate"
          >
            <span className="text-base">💬</span>
            <span>Lexi-Mate</span>
          </motion.button>
        ) : (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-[90vw] max-w-[256px] bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-gray-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-gray-900">
                Lexi-Mate — Emotional Support Companion
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-0.5 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="h-3.5 w-3.5 text-gray-600" />
              </button>
            </div>

            {/* Intro message */}
            <div className="mb-3">
              <div className="bg-gray-100 rounded-xl px-3 py-2.5 text-xs text-gray-800">
                Hi there! I'm Lexi-Mate, your friendly emotional support companion. How are you feeling today?
              </div>
            </div>

            {/* Open Full Chat button */}
            <Link href="/lexi-mate" onClick={() => setIsExpanded(false)}>
              <Button className="w-full bg-blue-600 text-white font-semibold rounded-full px-3 py-1.5 text-xs hover:bg-blue-700">
                Open Full Chat
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

