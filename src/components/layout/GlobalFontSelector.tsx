'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Type, Lock } from 'lucide-react'
import { useFont } from '@/app/providers/FontProvider'
import { useUserStore } from '@/store/userStore'
import { hasAccess } from '@/utils/planHelpers'
import Link from 'next/link'

type FontType = 'Lexend' | 'OpenDyslexic' | 'Arial' | 'Georgia'

const fontOptions: { value: FontType; label: string }[] = [
  { value: 'Lexend', label: 'Lexend' },
  { value: 'OpenDyslexic', label: 'OpenDyslexic' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Georgia', label: 'Georgia' },
]

export default function GlobalFontSelector() {
  const { font, setFont } = useFont()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { userPlan } = useUserStore()
  const allowedFonts = hasAccess("fonts", userPlan)
  
  // Default to base plan (Lexend only) if hasAccess returns null or invalid value
  const safeAllowedFonts = allowedFonts === "all" 
    ? "all"
    : Array.isArray(allowedFonts) 
      ? allowedFonts 
      : ["Lexend"]; // Fallback to base plan
  
  const isFontAllowed = (fontValue: FontType): boolean => {
    if (safeAllowedFonts === "all") return true
    if (!Array.isArray(safeAllowedFonts)) return fontValue === "Lexend"
    return safeAllowedFonts.includes(fontValue)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close on ESC key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handleFontChange = (selectedFont: FontType) => {
    if (!isFontAllowed(selectedFont)) {
      // Don't allow selection of locked fonts
      return
    }
    setFont(selectedFont)
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-32 right-6 md:bottom-32 md:right-8 z-40" ref={dropdownRef}>
      <AnimatePresence>
        {/* Font Selector Button - Minimal "T" Icon */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 flex items-center justify-center bg-card border border-border rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Font Selector"
          aria-expanded={isOpen}
        >
          <Type className="h-5 w-5 text-foreground" />
        </motion.button>

        {/* Dropdown Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full right-0 mb-2 w-44 bg-card border border-border rounded-lg shadow-xl backdrop-blur-md overflow-hidden"
          >
            <div className="p-1.5">
              {fontOptions.map((fontOption) => {
                const isLocked = !isFontAllowed(fontOption.value)
                return (
                  <button
                    key={fontOption.value}
                    onClick={() => handleFontChange(fontOption.value)}
                    disabled={isLocked}
                    className={`w-full text-left px-3 py-2 rounded-md text-xs transition-colors ${
                      font === fontOption.value
                        ? 'bg-primary text-primary-foreground font-medium'
                        : isLocked
                        ? 'text-muted-foreground opacity-50 cursor-not-allowed pointer-events-none'
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                    title={isLocked ? "Upgrade to Plus or Premium to unlock more fonts" : undefined}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        {fontOption.label}
                        {isLocked && <Lock className="h-3 w-3" />}
                      </span>
                      {font === fontOption.value && !isLocked && (
                        <span className="text-[10px]">✓</span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
