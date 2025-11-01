'use client'

import { useState } from 'react'
import { Settings, Type, Palette, Volume2, Eye, RotateCcw } from 'lucide-react'
import { useSettingsStore } from '@/store/settingsStore'

export default function ControlPanel() {
  const {
    text,
    reading,
    theme,
    tts,
    updateTextSettings,
    updateReadingSettings,
    updateThemeSettings,
    updateTTSSettings,
    resetSettings,
  } = useSettingsStore()
  
  const [activeTab, setActiveTab] = useState<'text' | 'reading' | 'theme' | 'tts'>('text')

  const tabs = [
    { id: 'text' as const, label: 'Text', icon: Type },
    { id: 'reading' as const, label: 'Reading', icon: Eye },
    { id: 'theme' as const, label: 'Theme', icon: Palette },
    { id: 'tts' as const, label: 'Audio', icon: Volume2 },
  ]

  return (
    <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm p-4 sm:p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center space-x-2">
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </h2>
        <button
          onClick={resetSettings}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
          title="Reset to defaults"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="rounded-lg bg-muted p-1 overflow-x-auto">
        <div className="grid grid-cols-4 gap-1 min-w-[280px] sm:min-w-0 sm:flex sm:items-stretch">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 inline-flex items-center justify-center gap-1 rounded-md px-3 py-3 min-h-[44px] text-sm font-medium transition-colors whitespace-nowrap data-[state=active]:shadow-sm ${
                activeTab === tab.id
                  ? 'bg-background text-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
              data-state={activeTab === tab.id ? 'active' : 'inactive'}
            >
              <Icon className="h-5 w-5" />
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          )
        })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === 'text' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Font Family
              </label>
              <select
                value={text.font}
                onChange={(e) => updateTextSettings({ font: e.target.value as any })}
                className="w-full p-2 border border-input bg-background text-foreground rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background"
              >
                <option value="lexend">Lexend (Recommended)</option>
                <option value="opendyslexic">OpenDyslexic</option>
                <option value="comic-neue">Comic Neue</option>
                <option value="default">Default System</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Font Size: {text.fontSize}px
              </label>
              <input
                type="range"
                min="12"
                max="32"
                value={text.fontSize}
                onChange={(e) => updateTextSettings({ fontSize: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Line Height: {text.lineHeight}
              </label>
              <input
                type="range"
                min="1.2"
                max="2.5"
                step="0.1"
                value={text.lineHeight}
                onChange={(e) => updateTextSettings({ lineHeight: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Letter Spacing: {text.letterSpacing}em
              </label>
              <input
                type="range"
                min="0"
                max="0.3"
                step="0.01"
                value={text.letterSpacing}
                onChange={(e) => updateTextSettings({ letterSpacing: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>
        )}

        {activeTab === 'reading' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Highlight Mode
              </label>
              <select
                value={reading.highlightMode}
                onChange={(e) => updateReadingSettings({ highlightMode: e.target.value as any })}
                className="w-full p-2 border border-input bg-background text-foreground rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background"
              >
                <option value="word">Word by Word</option>
                <option value="line">Line by Line</option>
                <option value="sentence">Sentence by Sentence</option>
                <option value="none">No Highlighting</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Reading Speed: {reading.readingSpeed} WPM
              </label>
              <input
                type="range"
                min="50"
                max="400"
                step="10"
                value={reading.readingSpeed}
                onChange={(e) => updateReadingSettings({ readingSpeed: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="autoScroll"
                checked={reading.autoScroll}
                onChange={(e) => updateReadingSettings({ autoScroll: e.target.checked })}
                className="rounded"
              />
              <label htmlFor="autoScroll" className="text-sm font-medium text-foreground">
                Auto-scroll to current word
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="focusMode"
                checked={reading.focusMode}
                onChange={(e) => updateReadingSettings({ focusMode: e.target.checked })}
                className="rounded"
              />
              <label htmlFor="focusMode" className="text-sm font-medium text-foreground">
                Focus mode (dim surrounding text)
              </label>
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Color Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: 'light', label: 'Light', bg: '#ffffff', text: '#1f2937' },
                  { value: 'dark', label: 'Dark', bg: '#1f2937', text: '#ffffff' },
                  { value: 'sepia', label: 'Sepia', bg: '#fef7ed', text: '#92400e' },
                  { value: 'custom', label: 'Custom', bg: theme.backgroundColor, text: theme.textColor },
                ].map((themeOption) => (
                  <button
                    key={themeOption.value}
                    onClick={() => updateThemeSettings({ theme: themeOption.value as any })}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                      theme.theme === themeOption.value
                        ? 'border-ring'
                        : 'border-border hover:border-foreground/30'
                    }`}
                    style={{
                      backgroundColor: themeOption.bg,
                      color: themeOption.text,
                    }}
                  >
                    {themeOption.label}
                  </button>
                ))}
              </div>
            </div>

            {theme.theme === 'custom' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Background Color
                  </label>
                  <input
                    type="color"
                    value={theme.backgroundColor}
                    onChange={(e) => updateThemeSettings({ backgroundColor: e.target.value })}
                    className="w-full h-10 rounded border border-input bg-background"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Text Color
                  </label>
                  <input
                    type="color"
                    value={theme.textColor}
                    onChange={(e) => updateThemeSettings({ textColor: e.target.value })}
                    className="w-full h-10 rounded border border-input bg-background"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Highlight Color
              </label>
              <input
                type="color"
                value={theme.highlightColor}
                onChange={(e) => updateThemeSettings({ highlightColor: e.target.value })}
                className="w-full h-10 rounded border border-input bg-background"
              />
            </div>
          </div>
        )}

        {activeTab === 'tts' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="ttsEnabled"
                checked={tts.enabled}
                onChange={(e) => updateTTSSettings({ enabled: e.target.checked })}
                className="rounded"
              />
              <label htmlFor="ttsEnabled" className="text-sm font-medium text-gray-700">
                Enable Text-to-Speech
              </label>
            </div>

            {tts.enabled && (
              <>
                <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                    Speech Rate: {tts.rate}x
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={tts.rate}
                    onChange={(e) => updateTTSSettings({ rate: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                    Pitch: {tts.pitch}
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={tts.pitch}
                    onChange={(e) => updateTTSSettings({ pitch: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                    Volume: {Math.round(tts.volume * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={tts.volume}
                    onChange={(e) => updateTTSSettings({ volume: parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
