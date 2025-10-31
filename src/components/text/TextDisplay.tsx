'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Square, SkipBack, SkipForward, Volume2, Settings2 } from 'lucide-react'
import { useTextStore } from '@/store/textStore'
import { useSettingsStore } from '@/store/settingsStore'
import { useTTS } from '@/hooks/useTTS'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export default function TextDisplay() {
  const { processedText, readingState, setCurrentWord, startReading, pauseReading, stopReading } = useTextStore()
  const settingsStore = useSettingsStore()
  const { text: textSettings, reading: readingSettings, tts: ttsSettings } = settingsStore
  
  // ✅ Updated TTS voice integration to match Learn Alphabets & Learn Numbers pages
  // Uses the same useTTS hook with voice preset support and async voice loading
  const { speak, stop: stopTTS, pause: pauseTTS, resume: resumeTTS, isSupported } = useTTS()
  const containerRef = useRef<HTMLDivElement>(null)
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(readingSettings.autoScroll)

  useEffect(() => {
    if (readingState.isReading && processedText) {
      const interval = setInterval(() => {
        const nextWord = readingState.currentPosition + 1
        if (nextWord < processedText.words.length) {
          setCurrentWord(nextWord)
          
          // ✅ Speak current word using the same TTS system as Learn Alphabets/Numbers
          // This ensures voice, tone, and pacing match those pages exactly
          if (isSupported && ttsSettings.enabled) {
            speak(processedText.words[nextWord])
          }
          
          // Auto-scroll to current word
          if (autoScrollEnabled) {
            scrollToCurrentWord()
          }
        } else {
          stopReading()
          stopTTS()
        }
      }, 60000 / readingSettings.readingSpeed) // Convert WPM to milliseconds
      
      return () => clearInterval(interval)
    }
  }, [readingState.isReading, readingState.currentPosition, processedText, readingSettings.readingSpeed, autoScrollEnabled, setCurrentWord, stopReading, speak, stopTTS, isSupported, ttsSettings.enabled])

  const scrollToCurrentWord = () => {
    const currentWordElement = document.querySelector(`[data-word-index="${readingState.currentPosition}"]`)
    if (currentWordElement && containerRef.current) {
      currentWordElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }

  const handlePlayPause = () => {
    if (readingState.isReading) {
      // ✅ Use pause instead of stop to match Learn Alphabets/Numbers behavior
      pauseReading()
      pauseTTS()
    } else {
      startReading()
      // ✅ Resume TTS if it was paused
      resumeTTS()
    }
  }

  const handleStop = () => {
    stopReading()
    stopTTS()
  }

  const handleWordClick = (wordIndex: number) => {
    setCurrentWord(wordIndex)
    if (readingState.isReading) {
      // ✅ Use pause instead of stop to match Learn Alphabets/Numbers behavior
      pauseReading()
      pauseTTS()
    }
  }

  const getTextStyles = () => {
    // For arial and georgia, use inline styles
    const fontFamily = textSettings.font === 'arial' ? 'Arial, sans-serif' :
                      textSettings.font === 'georgia' ? 'Georgia, serif' : undefined

    return {
      fontSize: `${textSettings.fontSize}px`,
      lineHeight: textSettings.lineHeight,
      letterSpacing: `${textSettings.letterSpacing}em`,
      wordSpacing: `${textSettings.wordSpacing}em`,
      ...(fontFamily ? { fontFamily } : {}),
    }
  }

  const getThemeStyles = () => {
    // Access the theme object from the store
    return {
      backgroundColor: settingsStore.theme.backgroundColor,
      color: settingsStore.theme.textColor,
    }
  }

  if (!processedText) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No text to display. Please input some text first.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Reading Controls */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setCurrentWord(Math.max(0, readingState.currentPosition - 1))}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white rounded transition-colors"
            disabled={readingState.currentPosition === 0}
          >
            <SkipBack className="h-5 w-5" />
          </button>
          
          <button
            onClick={handlePlayPause}
            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {readingState.isReading ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6" />
            )}
          </button>
          
          <button
            onClick={handleStop}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white rounded transition-colors"
          >
            <Square className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => setCurrentWord(Math.min(processedText.words.length - 1, readingState.currentPosition + 1))}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white rounded transition-colors"
            disabled={readingState.currentPosition >= processedText.words.length - 1}
          >
            <SkipForward className="h-5 w-5" />
          </button>

          {isSupported && (
            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">TTS Ready</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>
            Word {readingState.currentPosition + 1} of {processedText.words.length}
          </span>
          <span>
            {Math.round((readingState.currentPosition / processedText.words.length) * 100)}% Complete
          </span>
        </div>
      </div>

      {/* Reading Settings */}
      <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={autoScrollEnabled}
            onChange={(e) => setAutoScrollEnabled(e.target.checked)}
            className="rounded"
          />
          <span className="text-sm">Auto-scroll</span>
        </label>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm">Speed:</span>
          <span className="text-sm font-medium">{readingSettings.readingSpeed} WPM</span>
        </div>
      </div>

      {/* Text Display */}
      <div
        ref={containerRef}
        className="p-6 rounded-lg border min-h-96 max-h-96 overflow-y-auto"
        style={getThemeStyles()}
      >
        <div style={getTextStyles()}>
          {readingSettings.highlightMode === 'line' ? (
            // Line-by-line mode
            <div className="space-y-2">
              {processedText.sentences.map((sentence, sentenceIndex) => (
                <div
                  key={sentenceIndex}
                  className={`p-2 rounded ${
                    sentenceIndex === processedText.currentSentence
                      ? 'reading-line'
                      : readingSettings.focusMode
                      ? 'opacity-30'
                      : ''
                  }`}
                >
                  {sentence}
                </div>
              ))}
            </div>
          ) : (
            // Word-by-word mode
            <div className="leading-relaxed">
              {processedText.words.map((word, wordIndex) => (
                <span
                  key={wordIndex}
                  data-word-index={wordIndex}
                  onClick={() => handleWordClick(wordIndex)}
                  className={`cursor-pointer transition-all duration-200 ${
                    wordIndex === readingState.currentPosition
                      ? 'focus-highlight font-semibold'
                      : readingSettings.focusMode && Math.abs(wordIndex - readingState.currentPosition) > 2
                      ? 'opacity-30'
                      : 'hover:bg-gray-100'
                  }`}
                  style={{
                    marginRight: `${textSettings.wordSpacing}em`,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{
            width: `${(readingState.currentPosition / processedText.words.length) * 100}%`,
          }}
        />
      </div>
    </div>
  )
}
