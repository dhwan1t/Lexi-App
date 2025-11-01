'use client'

import { useEffect } from 'react'
import { useFont } from '@/app/providers/FontProvider'

export default function FontInitializer() {
  const { font } = useFont()
  
  // This component ensures the font is applied on mount
  // The actual font application is handled by FontProvider
  useEffect(() => {
    console.log('FontInitializer: Current font is', font)
  }, [font])
  
  return null
}
