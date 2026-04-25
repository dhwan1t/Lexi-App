// Enhanced Content script for dyslexia-friendly page transformation with TTS and Highlighting

class DyslexiaTransformer {
    constructor() {
        this.isActive = false
        this.originalStyles = new Map()
        this.settings = {
            enabled: false,
            font: 'lexend',
            fontSize: 18,
            theme: 'light',
            highlightLinks: true,
            increaseSpacing: true,
            ttsEnabled: false,
            highlightMode: 'none', // 'none', 'line', 'word'
            ttsRate: 1.0,
            ttsPitch: 1.0,
            ttsVolume: 0.8,
            autoScroll: true
        }
        
        // Initialize modules
        this.tts = null
        this.highlighter = null
        this.statusIndicator = null
        this.floatingControls = null
        
        this.init()
    }

    async init() {
        await this.loadSettings()
        this.setupMessageListener()
        this.setupKeyboardShortcuts()
        this.initializeTTS()
        this.initializeHighlighter()
        
        if (this.settings.enabled) {
            this.applyTransformations()
            this.showStatusIndicator('Dyslexia Mode Active')
        }
    }

    async loadSettings() {
        try {
            const result = await chrome.storage.sync.get('dyslexiaSettings')
            if (result.dyslexiaSettings) {
                this.settings = { ...this.settings, ...result.dyslexiaSettings }
            }
        } catch (error) {
            console.error('Failed to load settings:', error)
        }
    }

    initializeTTS() {
        if (typeof TTSEngine !== 'undefined') {
            this.tts = new TTSEngine()
            this.tts.updateSettings({
                rate: this.settings.ttsRate,
                pitch: this.settings.ttsPitch,
                volume: this.settings.ttsVolume
            })
            
            // Setup word highlighting callback
            this.tts.onWord((word, charIndex, charLength) => {
                if (this.highlighter && this.settings.highlightMode !== 'none') {
                    // Find and highlight the current word
                    this.highlightCurrentWord(word)
                }
            })
            
            this.tts.onEnd(() => {
                if (this.highlighter) {
                    this.highlighter.clear()
                }
            })
        }
    }

    initializeHighlighter() {
        if (typeof ReadingHighlighter !== 'undefined') {
            this.highlighter = new ReadingHighlighter()
            this.highlighter.setMode(this.settings.highlightMode)
            this.highlighter.setAutoScroll(this.settings.autoScroll)
            this.highlighter.setupKeyboardNavigation()
        }
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt+Shift+D: Toggle extension
            if (e.altKey && e.shiftKey && e.key === 'D') {
                e.preventDefault()
                this.settings.enabled = !this.settings.enabled
                this.saveSettings()
                if (this.settings.enabled) {
                    this.applyTransformations()
                } else {
                    this.removeTransformations()
                }
            }
            
            // Alt+Shift+T: Toggle TTS
            if (e.altKey && e.shiftKey && e.key === 'T') {
                e.preventDefault()
                this.toggleTTS()
            }
            
            // Alt+Shift+H: Toggle highlighting
            if (e.altKey && e.shiftKey && e.key === 'H') {
                e.preventDefault()
                this.cycleHighlightMode()
            }
            
            // Alt+Shift+R: Reset page
            if (e.altKey && e.shiftKey && e.key === 'R') {
                e.preventDefault()
                this.removeTransformations()
            }
            
            // Alt+Shift+S: Speak selected text
            if (e.altKey && e.shiftKey && e.key === 'S') {
                e.preventDefault()
                this.speakSelection()
            }
        })
    }

    setupMessageListener() {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            if (message.action === 'updateSettings') {
                this.settings = message.settings
                
                if (this.settings.enabled) {
                    this.applyTransformations()
                } else {
                    this.removeTransformations()
                }
                
                // Update TTS settings
                if (this.tts) {
                    this.tts.updateSettings({
                        rate: this.settings.ttsRate,
                        pitch: this.settings.ttsPitch,
                        volume: this.settings.ttsVolume
                    })
                }
                
                // Update highlighter settings
                if (this.highlighter) {
                    this.highlighter.setMode(this.settings.highlightMode)
                    this.highlighter.setAutoScroll(this.settings.autoScroll)
                }
                
            } else if (message.action === 'reset') {
                this.removeTransformations()
            } else if (message.action === 'speakPage') {
                this.speakPage()
            } else if (message.action === 'speakSelection') {
                this.speakSelection()
            } else if (message.action === 'stopTTS') {
                this.stopTTS()
            }
            
            sendResponse({ success: true })
        })
    }

    async saveSettings() {
        try {
            await chrome.storage.sync.set({ dyslexiaSettings: this.settings })
        } catch (error) {
            console.error('Failed to save settings:', error)
        }
    }

    applyTransformations() {
        if (this.isActive) {
            this.removeTransformations()
        }

        this.isActive = true
        this.injectStyles()
        this.transformTextElements()
        this.transformLinks()
        this.applyTheme()
        this.createFloatingControls()
        this.showStatusIndicator('Dyslexia Mode Active', 2000)
    }

    removeTransformations() {
        if (!this.isActive) return

        // Remove injected styles
        const styleElement = document.getElementById('dyslexia-companion-styles')
        if (styleElement) {
            styleElement.remove()
        }

        // Restore original styles
        this.originalStyles.forEach((originalStyle, element) => {
            if (element && element.parentNode) {
                element.style.cssText = originalStyle
            }
        })

        this.originalStyles.clear()
        this.removeFloatingControls()
        this.hideStatusIndicator()
        
        // Stop TTS and clear highlights
        if (this.tts) {
            this.tts.stop()
        }
        if (this.highlighter) {
            this.highlighter.clear()
        }

        this.isActive = false
    }

    injectStyles() {
        const existingStyle = document.getElementById('dyslexia-companion-styles')
        if (existingStyle) {
            existingStyle.remove()
        }

        const style = document.createElement('style')
        style.id = 'dyslexia-companion-styles'
        style.textContent = this.generateCSS()
        document.head.appendChild(style)
    }

    generateCSS() {
        const fontFamily = this.getFontFamily()
        const spacing = this.settings.increaseSpacing ? {
            letterSpacing: '0.12em',
            wordSpacing: '0.15em',
            lineHeight: '1.8'
        } : {
            letterSpacing: 'normal',
            wordSpacing: 'normal',
            lineHeight: 'normal'
        }

        return `
            .dyslexia-transformed {
                font-family: ${fontFamily} !important;
                font-size: ${this.settings.fontSize}px !important;
                letter-spacing: ${spacing.letterSpacing} !important;
                word-spacing: ${spacing.wordSpacing} !important;
                line-height: ${spacing.lineHeight} !important;
                transition: all 0.3s ease !important;
            }

            .dyslexia-link-highlight {
                background-color: rgba(59, 130, 246, 0.1) !important;
                border-radius: 3px !important;
                padding: 2px 4px !important;
                text-decoration: underline !important;
                text-decoration-color: #3b82f6 !important;
            }

            .dyslexia-theme-light {
                background-color: #ffffff !important;
                color: #1f2937 !important;
            }

            .dyslexia-theme-dark {
                background-color: #1f2937 !important;
                color: #f9fafb !important;
            }

            .dyslexia-theme-sepia {
                background-color: #fef7ed !important;
                color: #92400e !important;
            }

            .dyslexia-transformed h1,
            .dyslexia-transformed h2,
            .dyslexia-transformed h3,
            .dyslexia-transformed h4,
            .dyslexia-transformed h5,
            .dyslexia-transformed h6 {
                margin-bottom: 0.8em !important;
                margin-top: 1.2em !important;
            }

            .dyslexia-transformed p {
                margin-bottom: 1em !important;
            }

            .dyslexia-transformed ul,
            .dyslexia-transformed ol {
                margin-bottom: 1em !important;
                padding-left: 2em !important;
            }

            .dyslexia-transformed li {
                margin-bottom: 0.5em !important;
            }
        `
    }

    getFontFamily() {
        const fonts = {
            'lexend': '"Lexend", sans-serif',
            'opendyslexic': '"OpenDyslexic", sans-serif',
            'comic-neue': '"Comic Neue", cursive',
            'default': 'system-ui, -apple-system, sans-serif'
        }
        
        return fonts[this.settings.font] || fonts.default
    }

    transformTextElements() {
        const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div, li, td, th, blockquote, article, section')
        
        textElements.forEach(element => {
            if (element.offsetParent === null || 
                element.tagName === 'SCRIPT' || 
                element.tagName === 'STYLE' ||
                element.classList.contains('dyslexia-transformed') ||
                element.closest('.dyslexia-floating-controls') ||
                element.closest('.dyslexia-status-indicator')) {
                return
            }

            this.originalStyles.set(element, element.style.cssText)
            element.classList.add('dyslexia-transformed')
        })
    }

    transformLinks() {
        if (!this.settings.highlightLinks) return

        const links = document.querySelectorAll('a')
        links.forEach(link => {
            if (!link.classList.contains('dyslexia-link-highlight')) {
                this.originalStyles.set(link, link.style.cssText)
                link.classList.add('dyslexia-link-highlight')
            }
        })
    }

    applyTheme() {
        this.originalStyles.set(document.body, document.body.style.cssText)
        document.body.classList.add(`dyslexia-theme-${this.settings.theme}`)
        
        const containers = document.querySelectorAll('main, article, section, .content, .container, #content, #main')
        containers.forEach(container => {
            this.originalStyles.set(container, container.style.cssText)
            container.classList.add(`dyslexia-theme-${this.settings.theme}`)
        })
    }

    // TTS Functions
    toggleTTS() {
        if (!this.tts) return

        if (this.tts.isPlaying) {
            this.tts.stop()
            this.showStatusIndicator('TTS Stopped', 1500)
        } else {
            this.speakPage()
        }
    }

    async speakPage() {
        if (!this.tts) return

        try {
            const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, blockquote')
            let text = ''
            
            elements.forEach(el => {
                if (el.offsetParent !== null) {
                    text += el.textContent.trim() + '. '
                }
            })

            if (text) {
                this.showStatusIndicator('Reading Page...', 0)
                await this.tts.speak(text)
                this.hideStatusIndicator()
            }
        } catch (error) {
            console.error('TTS Error:', error)
            this.showStatusIndicator('TTS Error', 2000)
        }
    }

    async speakSelection() {
        if (!this.tts) return

        try {
            const selection = window.getSelection()
            const text = selection.toString().trim()
            
            if (text) {
                this.showStatusIndicator('Reading Selection...', 0)
                await this.tts.speak(text)
                this.hideStatusIndicator()
            } else {
                this.showStatusIndicator('No text selected', 2000)
            }
        } catch (error) {
            console.error('TTS Error:', error)
            this.showStatusIndicator('TTS Error', 2000)
        }
    }

    stopTTS() {
        if (this.tts) {
            this.tts.stop()
            if (this.highlighter) {
                this.highlighter.clear()
            }
            this.showStatusIndicator('TTS Stopped', 1500)
        }
    }

    highlightCurrentWord(word) {
        // This would need more sophisticated implementation
        // to find the exact element containing the word
        console.log('Highlighting word:', word)
    }

    // Highlight Functions
    cycleHighlightMode() {
        if (!this.highlighter) return

        const modes = ['none', 'line', 'word']
        const currentIndex = modes.indexOf(this.settings.highlightMode)
        const nextIndex = (currentIndex + 1) % modes.length
        
        this.settings.highlightMode = modes[nextIndex]
        this.highlighter.setMode(this.settings.highlightMode)
        this.saveSettings()
        
        this.showStatusIndicator(`Highlight: ${this.settings.highlightMode}`, 1500)
    }

    // UI Functions
    createFloatingControls() {
        if (this.floatingControls) return

        const controls = document.createElement('div')
        controls.className = 'dyslexia-floating-controls'
        controls.innerHTML = `
            <button id="dyslexia-tts-btn" title="Text-to-Speech (Alt+Shift+T)" aria-label="Toggle text-to-speech">
                🔊
            </button>
            <button id="dyslexia-highlight-btn" title="Highlight Mode (Alt+Shift+H)" aria-label="Toggle highlight mode">
                💡
            </button>
            <button id="dyslexia-reset-btn" title="Reset Page (Alt+Shift+R)" aria-label="Reset page">
                🔄
            </button>
        `

        document.body.appendChild(controls)
        this.floatingControls = controls

        // Add event listeners
        document.getElementById('dyslexia-tts-btn').addEventListener('click', () => this.toggleTTS())
        document.getElementById('dyslexia-highlight-btn').addEventListener('click', () => this.cycleHighlightMode())
        document.getElementById('dyslexia-reset-btn').addEventListener('click', () => this.removeTransformations())
    }

    removeFloatingControls() {
        if (this.floatingControls) {
            this.floatingControls.remove()
            this.floatingControls = null
        }
    }

    showStatusIndicator(message, duration = 0) {
        this.hideStatusIndicator()

        const indicator = document.createElement('div')
        indicator.className = 'dyslexia-status-indicator'
        indicator.innerHTML = `
            <span class="dyslexia-status-dot"></span>
            <span>${message}</span>
        `

        document.body.appendChild(indicator)
        this.statusIndicator = indicator

        if (duration > 0) {
            setTimeout(() => this.hideStatusIndicator(), duration)
        }
    }

    hideStatusIndicator() {
        if (this.statusIndicator) {
            this.statusIndicator.classList.add('dyslexia-status-hiding')
            setTimeout(() => {
                if (this.statusIndicator && this.statusIndicator.parentNode) {
                    this.statusIndicator.remove()
                    this.statusIndicator = null
                }
            }, 300)
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DyslexiaTransformer()
    })
} else {
    new DyslexiaTransformer()
}

