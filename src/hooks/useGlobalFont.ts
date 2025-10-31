'use client'

import { useEffect } from 'react'
import { useSettingsStore } from '@/store/settingsStore'

export function useGlobalFont() {
  const { text } = useSettingsStore()

  useEffect(() => {
    const root = document.documentElement
    
    // Remove previous font classes
    root.classList.remove('font-lexend', 'font-opendyslexic', 'font-comic-neue')
    root.style.fontFamily = ''
    
    // Apply current font class or inline style
    switch (text.font) {
      case 'lexend':
        root.classList.add('font-lexend')
        break
      case 'opendyslexic':
        root.classList.add('font-opendyslexic')
        break
      case 'comic-neue':
        root.classList.add('font-comic-neue')
        break
      case 'arial':
        root.style.fontFamily = 'Arial, sans-serif'
        break
      case 'georgia':
        root.style.fontFamily = 'Georgia, serif'
        break
      default:
        // Default system font - don't add any class, use browser default
        break
    }
    
    // Apply font size to root if needed
    root.style.fontSize = `${text.fontSize}px`
  }, [text.font, text.fontSize])
}

