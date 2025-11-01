'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type FontType = 'Lexend' | 'OpenDyslexic' | 'Arial' | 'Georgia'

interface FontContextType {
  font: FontType
  setFont: (font: FontType) => void
}

const FontContext = createContext<FontContextType | undefined>(undefined)

const fontFamilies: Record<FontType, string> = {
  'Lexend': "'Lexend', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  'OpenDyslexic': "'OpenDyslexic', 'Lexend', system-ui, sans-serif",
  'Arial': "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  'Georgia': "Georgia, 'Times New Roman', Times, serif"
}

export function FontProvider({ children }: { children: ReactNode }) {
  const [font, setFontState] = useState<FontType>('Lexend')
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize font from localStorage on mount
  useEffect(() => {
    const savedFont = localStorage.getItem('lexi:font') as FontType | null
    if (savedFont && Object.keys(fontFamilies).includes(savedFont)) {
      setFontState(savedFont)
    }
    setIsInitialized(true)
  }, [])

  // Update CSS variable and localStorage whenever font changes
  useEffect(() => {
    if (!isInitialized) return

    const root = document.documentElement
    const fontFamily = fontFamilies[font]
    
    // Update CSS variable
    root.style.setProperty('--lexi-font', fontFamily)
    
    // Save to localStorage
    localStorage.setItem('lexi:font', font)
    
    console.log(`Font changed to: ${font}`)
  }, [font, isInitialized])

  const setFont = (newFont: FontType) => {
    if (Object.keys(fontFamilies).includes(newFont)) {
      setFontState(newFont)
    }
  }

  return (
    <FontContext.Provider value={{ font, setFont }}>
      {children}
    </FontContext.Provider>
  )
}

export function useFont() {
  const context = useContext(FontContext)
  if (context === undefined) {
    throw new Error('useFont must be used within a FontProvider')
  }
  return context
}

