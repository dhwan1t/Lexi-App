// Text-to-Speech Module for Dyslexia Learning Companion Extension

class TTSEngine {
  constructor() {
    this.synth = window.speechSynthesis
    this.utterance = null
    this.isPlaying = false
    this.isPaused = false
    this.currentText = ''
    this.settings = {
      rate: 1.0,
      pitch: 1.0,
      volume: 0.8,
      voice: null
    }
    this.onWordCallback = null
    this.onEndCallback = null
    
    this.init()
  }

  init() {
    // Wait for voices to load
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => {
        this.loadVoices()
      }
    }
    this.loadVoices()
  }

  loadVoices() {
    const voices = this.synth.getVoices()
    // Prefer English voices
    const englishVoices = voices.filter(voice => voice.lang.startsWith('en'))
    if (englishVoices.length > 0 && !this.settings.voice) {
      this.settings.voice = englishVoices[0]
    }
  }

  updateSettings(settings) {
    this.settings = { ...this.settings, ...settings }
  }

  speak(text, options = {}) {
    return new Promise((resolve, reject) => {
      if (!text || text.trim() === '') {
        reject(new Error('No text provided'))
        return
      }

      // Stop any ongoing speech
      this.stop()

      this.currentText = text
      this.utterance = new SpeechSynthesisUtterance(text)
      
      // Apply settings
      this.utterance.rate = this.settings.rate
      this.utterance.pitch = this.settings.pitch
      this.utterance.volume = this.settings.volume
      
      if (this.settings.voice) {
        this.utterance.voice = this.settings.voice
      }

      // Event handlers
      this.utterance.onstart = () => {
        this.isPlaying = true
        this.isPaused = false
        if (options.onStart) options.onStart()
      }

      this.utterance.onend = () => {
        this.isPlaying = false
        this.isPaused = false
        if (this.onEndCallback) this.onEndCallback()
        if (options.onEnd) options.onEnd()
        resolve()
      }

      this.utterance.onerror = (event) => {
        console.error('TTS Error:', event)
        this.isPlaying = false
        this.isPaused = false
        if (options.onError) options.onError(event)
        reject(event)
      }

      this.utterance.onpause = () => {
        this.isPaused = true
        if (options.onPause) options.onPause()
      }

      this.utterance.onresume = () => {
        this.isPaused = false
        if (options.onResume) options.onResume()
      }

      // Word boundary tracking (for highlighting)
      this.utterance.onboundary = (event) => {
        if (event.name === 'word') {
          const word = text.substr(event.charIndex, event.charLength)
          if (this.onWordCallback) {
            this.onWordCallback(word, event.charIndex, event.charLength)
          }
          if (options.onWord) {
            options.onWord(word, event.charIndex, event.charLength)
          }
        }
      }

      // Start speaking
      this.synth.speak(this.utterance)
    })
  }

  pause() {
    if (this.isPlaying && !this.isPaused) {
      this.synth.pause()
      this.isPaused = true
      return true
    }
    return false
  }

  resume() {
    if (this.isPlaying && this.isPaused) {
      this.synth.resume()
      this.isPaused = false
      return true
    }
    return false
  }

  stop() {
    if (this.isPlaying || this.isPaused) {
      this.synth.cancel()
      this.isPlaying = false
      this.isPaused = false
      return true
    }
    return false
  }

  toggle() {
    if (this.isPlaying && !this.isPaused) {
      return this.pause()
    } else if (this.isPaused) {
      return this.resume()
    }
    return false
  }

  setRate(rate) {
    this.settings.rate = Math.max(0.5, Math.min(2.0, rate))
    if (this.isPlaying && this.utterance) {
      // Restart with new rate
      const wasPlaying = this.isPlaying
      const currentText = this.currentText
      this.stop()
      if (wasPlaying) {
        this.speak(currentText)
      }
    }
  }

  setPitch(pitch) {
    this.settings.pitch = Math.max(0.5, Math.min(2.0, pitch))
    if (this.isPlaying && this.utterance) {
      const wasPlaying = this.isPlaying
      const currentText = this.currentText
      this.stop()
      if (wasPlaying) {
        this.speak(currentText)
      }
    }
  }

  setVolume(volume) {
    this.settings.volume = Math.max(0, Math.min(1.0, volume))
    if (this.utterance) {
      this.utterance.volume = this.settings.volume
    }
  }

  setVoice(voiceIndex) {
    const voices = this.synth.getVoices()
    if (voiceIndex >= 0 && voiceIndex < voices.length) {
      this.settings.voice = voices[voiceIndex]
      return true
    }
    return false
  }

  getVoices() {
    return this.synth.getVoices()
  }

  getStatus() {
    return {
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      currentText: this.currentText,
      settings: this.settings
    }
  }

  onWord(callback) {
    this.onWordCallback = callback
  }

  onEnd(callback) {
    this.onEndCallback = callback
  }

  // Utility: Speak selected text
  speakSelection() {
    const selection = window.getSelection()
    const text = selection.toString().trim()
    if (text) {
      return this.speak(text)
    }
    return Promise.reject(new Error('No text selected'))
  }

  // Utility: Speak element text
  speakElement(element) {
    if (element && element.textContent) {
      const text = element.textContent.trim()
      return this.speak(text)
    }
    return Promise.reject(new Error('No text in element'))
  }

  // Utility: Speak visible text on page
  speakPage() {
    const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, td, blockquote')
    let text = ''
    
    elements.forEach(el => {
      // Only get text from visible elements
      if (el.offsetParent !== null) {
        text += el.textContent.trim() + '. '
      }
    })

    if (text) {
      return this.speak(text)
    }
    return Promise.reject(new Error('No readable text found on page'))
  }
}

// Export for use in content script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TTSEngine
}

