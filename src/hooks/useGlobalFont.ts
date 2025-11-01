'use client'

import { useEffect } from 'react'
import { useSettingsStore } from '@/store/settingsStore'

/**
 * Legacy hook for backward compatibility
 * The font is now primarily controlled by FontProvider
 * This hook only handles fontSize from the settings store
 */
export function useGlobalFont() {
  const { text } = useSettingsStore()

  useEffect(() => {
    const root = document.documentElement
    
    // Only apply font size, not font family (handled by FontProvider)
    root.style.fontSize = `${text.fontSize}px`
  }, [text.fontSize])
}
