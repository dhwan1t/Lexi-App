'use client'

import { Brain, Settings, Download, Upload, User } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'
import { useState, useRef } from 'react'
import ProfileMenu from './ProfileMenu'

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
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Lexi
              </h1>
              <p className="text-sm text-muted-foreground">
                Smart Reading Companion
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleExportSettings}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Export Settings"
            >
              <Download className="h-5 w-5" />
            </button>
            
            <label className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors cursor-pointer" title="Import Settings">
              <Upload className="h-5 w-5" />
              <input
                type="file"
                accept=".json"
                onChange={handleImportSettings}
                className="hidden"
              />
            </label>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Settings"
            >
              <Settings className="h-5 w-5" />
            </button>

            {/* Profile Button */}
            <button
              ref={profileButtonRef}
              onClick={(e) => {
                e.stopPropagation()
                setShowProfileMenu(!showProfileMenu)
              }}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              title="Profile"
              aria-label="User Profile"
              aria-expanded={showProfileMenu}
            >
              <User className="h-5 w-5" />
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
