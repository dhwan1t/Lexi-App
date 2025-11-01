'use client'

import Link from 'next/link'
import { Brain, Settings, Download, Upload, User, ArrowUpCircle } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'
import { useState, useRef } from 'react'
import ProfileMenu from './ProfileMenu'
import { motion } from 'framer-motion'

export default function Header() {
  const { theme, exportSettings, importSettings } = useSettingsStore()
  const [showSettings, setShowSettings] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const profileButtonRef = useRef<HTMLButtonElement>(null)

  const handleExportSettings = () => {
    const settings = exportSettings()
    const blob = new Blob([settings], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'dyslexia-companion-settings.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        importSettings(content)
      }
      reader.readAsText(file)
    }
  }

  return (
    <header className={`border-b border-border bg-background transition-colors duration-300`}>
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10 flex-shrink-0">
              <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground truncate">
                Lexi
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground truncate">
                Smart Reading Companion
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <button
              onClick={handleExportSettings}
              className="p-1.5 sm:p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Export Settings"
            >
              <Download className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            
            <label className="p-1.5 sm:p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors cursor-pointer" title="Import Settings">
              <Upload className="h-4 w-4 sm:h-5 sm:w-5" />
              <input
                type="file"
                accept=".json"
                onChange={handleImportSettings}
                className="hidden"
              />
            </label>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-1.5 sm:p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Settings"
            >
              <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            {/* Upgrade Button */}
            <Link 
              href="/plans"
              title="View Plans"
            >
              <motion.div
                whileHover={{ scale: 1.1, filter: "brightness(1.1)" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="p-1.5 sm:p-2 text-yellow-400 hover:text-yellow-300 hover:scale-110 rounded-lg cursor-pointer transition-all duration-200"
              >
                <ArrowUpCircle className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.div>
            </Link>

            {/* Profile Button */}
            <button
              ref={profileButtonRef}
              onClick={(e) => {
                e.stopPropagation()
                setShowProfileMenu(!showProfileMenu)
              }}
              className="p-1.5 sm:p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Profile"
              aria-label="User Profile"
              aria-expanded={showProfileMenu}
            >
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Profile Menu Popup */}
      <ProfileMenu 
        isOpen={showProfileMenu} 
        onClose={() => setShowProfileMenu(false)}
        triggerRef={profileButtonRef}
      />
    </header>
  )
}
