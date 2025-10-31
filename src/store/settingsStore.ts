import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AppSettings } from '@/types'

interface SettingsStore extends AppSettings {
  // Quick access to commonly used settings
  currentTheme: 'light' | 'dark' | 'sepia' | 'custom'
  font: 'opendyslexic' | 'lexend' | 'comic-neue' | 'default' | 'arial' | 'georgia'
  fontSize: number
  
  // Actions
  updateTextSettings: (settings: Partial<AppSettings['text']>) => void
  updateReadingSettings: (settings: Partial<AppSettings['reading']>) => void
  updateThemeSettings: (settings: Partial<AppSettings['theme']>) => void
  updateTTSSettings: (settings: Partial<AppSettings['tts']>) => void
  resetSettings: () => void
  exportSettings: () => string
  importSettings: (settingsJson: string) => void
}

const defaultSettings: AppSettings = {
  text: {
    font: 'lexend',
    fontSize: 18,
    lineHeight: 1.8,
    letterSpacing: 0.12,
    wordSpacing: 0.15,
  },
  reading: {
    highlightMode: 'word',
    readingSpeed: 200,
    autoScroll: true,
    focusMode: false,
  },
  theme: {
    theme: 'light',
    backgroundColor: '#ffffff',
    textColor: '#1f2937',
    highlightColor: '#fde047',
  },
  tts: {
    voice: '',
    voicePreset: 'male-us',
    rate: 1.0,
    pitch: 1.0,
    volume: 0.8,
    enabled: true,
  },
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      ...defaultSettings,
      currentTheme: defaultSettings.theme.theme,
      font: defaultSettings.text.font,
      fontSize: defaultSettings.text.fontSize,

      updateTextSettings: (settings) => {
        const currentText = get().text
        const newTextSettings = { ...currentText, ...settings }
        set({ 
          text: newTextSettings,
          font: newTextSettings.font,
          fontSize: newTextSettings.fontSize,
        })
      },

      updateReadingSettings: (settings) => {
        const currentReading = get().reading
        set({ reading: { ...currentReading, ...settings } })
      },

      updateThemeSettings: (settings) => {
        const currentTheme = get().theme as any
        const newThemeSettings = { ...currentTheme, ...settings }
        set({ 
          theme: newThemeSettings,
          currentTheme: newThemeSettings.theme,
        })
      },

      updateTTSSettings: (settings) => {
        const currentTTS = get().tts
        set({ tts: { ...currentTTS, ...settings } })
      },

      resetSettings: () => {
        set({
          ...defaultSettings,
          currentTheme: defaultSettings.theme.theme,
          font: defaultSettings.text.font,
          fontSize: defaultSettings.text.fontSize,
        })
      },

      exportSettings: () => {
        const { updateTextSettings, updateReadingSettings, updateThemeSettings, updateTTSSettings, resetSettings, exportSettings, importSettings, ...settings } = get()
        return JSON.stringify(settings, null, 2)
      },

      importSettings: (settingsJson: string) => {
        try {
          const importedSettings = JSON.parse(settingsJson)
          set({
            ...importedSettings,
            theme: importedSettings.theme?.theme || defaultSettings.theme.theme,
            font: importedSettings.text?.font || defaultSettings.text.font,
            fontSize: importedSettings.text?.fontSize || defaultSettings.text.fontSize,
          })
        } catch (error) {
          console.error('Failed to import settings:', error)
        }
      },
    }),
    {
      name: 'dyslexia-companion-settings',
      partialize: (state) => ({
        text: state.text,
        reading: state.reading,
        theme: state.theme,
        tts: state.tts,
      }),
    }
  )
)
