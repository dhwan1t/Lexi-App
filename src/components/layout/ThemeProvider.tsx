'use client'

import { useEffect, useState } from 'react'
import { useSettingsStore } from '@/store/settingsStore'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const { currentTheme, theme } = useSettingsStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    // Remove all theme classes
    document.documentElement.classList.remove('light', 'dark', 'sepia')
    document.body.classList.remove('light', 'dark', 'sepia')

    // Apply the current theme
    if (currentTheme !== 'custom') {
      document.documentElement.classList.add(currentTheme)
      document.body.classList.add(currentTheme)
    }

    // Handle custom theme with CSS variables
    if (currentTheme === 'custom') {
      document.body.style.backgroundColor = theme.backgroundColor
      document.body.style.color = theme.textColor
    } else {
      document.body.style.backgroundColor = ''
      document.body.style.color = ''
    }
  }, [currentTheme, theme, mounted])

  return <>{children}</>
}
