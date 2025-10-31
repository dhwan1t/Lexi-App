'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useSettingsStore } from '@/store/settingsStore'

export function useTTS() {
  const { tts } = useSettingsStore()
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentProvider, setCurrentProvider] = useState<'web-speech' | 'google-tts'>('web-speech')
  const isWebSpeechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [isGoogleTTSAvailable, setIsGoogleTTSAvailable] = useState(false)

  useEffect(() => {
    if (!isWebSpeechSupported) return

    // Cancel any ongoing speech when settings change
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel()
    }
  }, [tts, isWebSpeechSupported])

  // Check Google TTS availability
  useEffect(() => {
    // In a real implementation, you'd check for Google TTS API key
    // For now, we'll simulate availability
    setIsGoogleTTSAvailable(false) // Set to true when API key is available
  }, [])

  const getVoiceForPreset = useCallback(() => {
    if (!isWebSpeechSupported) return undefined
    const preset = (tts as any).voicePreset as string | undefined
    const voices = speechSynthesis.getVoices()
    if (!preset) return voices.find(v => v.name === tts.voice)
    const region = preset.split('-')[1] as string
    const langMap: Record<string, string> = { us: 'en-US', uk: 'en-GB', in: 'en-IN' }
    const targetLang = langMap[region]
    const inLocale = voices.filter(v => v.lang?.toLowerCase().startsWith(targetLang.toLowerCase()))

    // Male-only hints per locale
    const NAME_HINTS: Record<string, string[]> = {
      'en-GB': ['Daniel', 'Brian', 'George', 'Arthur', 'Oliver', 'Ryan'],
      'en-IN': ['Ravi', 'Rishi', 'Aarav', 'Arjun', 'Kabir', 'Rahul'],
      'en-US': ['David', 'Alex', 'Fred', 'Matthew', 'Guy', 'Brian']
    }
    const hints = NAME_HINTS[targetLang] || []
    const hinted = inLocale.find(v => hints.some(h => v.name.toLowerCase().includes(h.toLowerCase())))
    if (hinted) return hinted

    // If no hint match, choose first in-locale voice (still accent-correct)
    if (inLocale.length) return inLocale[0]
    return undefined
  }, [isWebSpeechSupported, tts])

  const speakWithWebSpeech = useCallback((text: string) => {
    if (!isWebSpeechSupported || !tts.enabled || !text.trim()) return

    // Cancel any ongoing speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = tts.rate
    utterance.pitch = tts.pitch
    utterance.volume = tts.volume

    // Set voice by preset or explicit voice name
    // Resolve concrete voice: explicit id wins, then preset mapping
    const explicit = speechSynthesis.getVoices().find(v => v.name === tts.voice)
    const selectedVoice = explicit || getVoiceForPreset()
    if (selectedVoice) utterance.voice = selectedVoice
    console.debug('[TTS] Using voice:', utterance.voice?.name, utterance.voice?.lang)

    utteranceRef.current = utterance
    speechSynthesis.speak(utterance)
  }, [tts, isWebSpeechSupported, getVoiceForPreset])

  const speakWithGoogleTTS = useCallback(async (text: string) => {
    if (!isGoogleTTSAvailable || !tts.enabled || !text.trim()) return

    try {
      // In a real implementation, you'd call Google TTS API
      // For now, we'll create a placeholder
      const response = await fetch('/api/tts/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          voice: tts.voice,
          rate: tts.rate,
          pitch: tts.pitch,
        }),
      })

      if (response.ok) {
        const audioBlob = await response.blob()
        const audioUrl = URL.createObjectURL(audioBlob)
        
        if (audioRef.current) {
          audioRef.current.pause()
        }
        
        audioRef.current = new Audio(audioUrl)
        audioRef.current.volume = tts.volume
        await audioRef.current.play()
      }
    } catch (error) {
      console.error('Google TTS error:', error)
      // Fallback to Web Speech API
      speakWithWebSpeech(text)
    }
  }, [tts, isGoogleTTSAvailable, speakWithWebSpeech])

  const speak = useCallback((text: string) => {
    if (currentProvider === 'google-tts' && isGoogleTTSAvailable) {
      speakWithGoogleTTS(text)
    } else {
      speakWithWebSpeech(text)
    }
  }, [currentProvider, isGoogleTTSAvailable, speakWithGoogleTTS, speakWithWebSpeech])

  const stop = useCallback(() => {
    if (isWebSpeechSupported) {
      speechSynthesis.cancel()
    }
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [isWebSpeechSupported])

  const pause = useCallback(() => {
    if (isWebSpeechSupported) {
      speechSynthesis.pause()
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [isWebSpeechSupported])

  const resume = useCallback(() => {
    if (isWebSpeechSupported) {
      speechSynthesis.resume()
    }
    if (audioRef.current) {
      audioRef.current.play()
    }
  }, [isWebSpeechSupported])

  const getVoices = useCallback(() => {
    if (!isWebSpeechSupported) return []
    return speechSynthesis.getVoices()
  }, [isWebSpeechSupported])

  const switchProvider = useCallback((provider: 'web-speech' | 'google-tts') => {
    stop() // Stop current playback
    setCurrentProvider(provider)
  }, [stop])

  return {
    speak,
    stop,
    pause,
    resume,
    getVoices,
    switchProvider,
    currentProvider,
    isSupported: isWebSpeechSupported || isGoogleTTSAvailable,
    isWebSpeechSupported,
    isGoogleTTSAvailable,
    isPlaying: isWebSpeechSupported ? speechSynthesis.speaking : false,
    isPaused: isWebSpeechSupported ? speechSynthesis.pending : false,
  }
}
