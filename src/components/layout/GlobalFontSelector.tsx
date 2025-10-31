'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Type } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'

const fontOptions = [
  { value: 'lexend', label: 'Lexend' },
  { value: 'opendyslexic', label: 'OpenDyslexic' },
  { value: 'arial', label: 'Arial' },
  { value: 'georgia', label: 'Georgia' },
]

export default function GlobalFontSelector() {
  const { text, updateTextSettings } = useSettingsStore()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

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

  const handleFontChange = (font: string) => {
    updateTextSettings({ font: font as any })
    setIsOpen(false)
  }

  // Handle migration: if user had 'default' or 'comic-neue', switch to Lexend
  useEffect(() => {
    if (text.font === 'default' || text.font === 'comic-neue' || !fontOptions.find(f => f.value === text.font)) {
      updateTextSettings({ font: 'lexend' as any })
    }
  }, [text.font, updateTextSettings])

  // If current font is not in new options, default to Lexend
  const currentFont = fontOptions.find(f => f.value === text.font) || fontOptions[0]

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
              {fontOptions.map((font) => (
                <button
                  key={font.value}
                  onClick={() => handleFontChange(font.value)}
                  className={`w-full text-left px-3 py-2 rounded-md text-xs transition-colors ${
                    text.font === font.value
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{font.label}</span>
                    {text.font === font.value && (
                      <span className="text-[10px]">✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

