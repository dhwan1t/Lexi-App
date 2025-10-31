// Content script for dyslexia-friendly page transformation
class DyslexiaTransformer {
    constructor() {
        this.isActive = false;
        this.originalStyles = new Map();
        this.settings = {
            enabled: false,
            font: 'lexend',
            fontSize: 18,
            theme: 'light',
            highlightLinks: true,
            increaseSpacing: true
        };
        
        this.init();
    }

    async init() {
        await this.loadSettings();
        this.setupMessageListener();
        
        if (this.settings.enabled) {
            this.applyTransformations();
        }
    }

    async loadSettings() {
        try {
            const result = await chrome.storage.sync.get('dyslexiaSettings');
            if (result.dyslexiaSettings) {
                this.settings = { ...this.settings, ...result.dyslexiaSettings };
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    }

    setupMessageListener() {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            if (message.action === 'updateSettings') {
                this.settings = message.settings;
                
                if (this.settings.enabled) {
                    this.applyTransformations();
                } else {
                    this.removeTransformations();
                }
            } else if (message.action === 'reset') {
                this.removeTransformations();
            }
            
            sendResponse({ success: true });
        });
    }

    applyTransformations() {
        if (this.isActive) {
            this.removeTransformations();
        }

        this.isActive = true;
        this.injectStyles();
        this.transformTextElements();
        this.transformLinks();
        this.applyTheme();
    }

    removeTransformations() {
        if (!this.isActive) return;

        // Remove injected styles
        const styleElement = document.getElementById('dyslexia-companion-styles');
        if (styleElement) {
            styleElement.remove();
        }

        // Restore original styles
        this.originalStyles.forEach((originalStyle, element) => {
            if (element && element.parentNode) {
                element.style.cssText = originalStyle;
            }
        });

        this.originalStyles.clear();
        this.isActive = false;
    }

    injectStyles() {
        // Remove existing styles
        const existingStyle = document.getElementById('dyslexia-companion-styles');
        if (existingStyle) {
            existingStyle.remove();
        }

        const style = document.createElement('style');
        style.id = 'dyslexia-companion-styles';
        style.textContent = this.generateCSS();
        document.head.appendChild(style);
    }

    generateCSS() {
        const fontFamily = this.getFontFamily();
        const spacing = this.settings.increaseSpacing ? {
            letterSpacing: '0.12em',
            wordSpacing: '0.15em',
            lineHeight: '1.8'
        } : {
            letterSpacing: 'normal',
            wordSpacing: 'normal',
            lineHeight: 'normal'
        };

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

            /* Improve readability for common elements */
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
        `;
    }

    getFontFamily() {
        const fonts = {
            'lexend': '"Lexend", sans-serif',
            'opendyslexic': '"OpenDyslexic", sans-serif',
            'comic-neue': '"Comic Neue", cursive',
            'default': 'system-ui, -apple-system, sans-serif'
        };
        
        return fonts[this.settings.font] || fonts.default;
    }

    transformTextElements() {
        const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div, li, td, th, blockquote, article, section');
        
        textElements.forEach(element => {
            // Skip if element is not visible or is a script/style element
            if (element.offsetParent === null || 
                element.tagName === 'SCRIPT' || 
                element.tagName === 'STYLE' ||
                element.classList.contains('dyslexia-transformed')) {
                return;
            }

            // Store original style
            this.originalStyles.set(element, element.style.cssText);
            
            // Apply transformation class
            element.classList.add('dyslexia-transformed');
        });
    }

    transformLinks() {
        if (!this.settings.highlightLinks) return;

        const links = document.querySelectorAll('a');
        links.forEach(link => {
            if (!link.classList.contains('dyslexia-link-highlight')) {
                this.originalStyles.set(link, link.style.cssText);
                link.classList.add('dyslexia-link-highlight');
            }
        });
    }

    applyTheme() {
        // Apply theme to body
        this.originalStyles.set(document.body, document.body.style.cssText);
        document.body.classList.add(`dyslexia-theme-${this.settings.theme}`);
        
        // Apply theme to common containers
        const containers = document.querySelectorAll('main, article, section, .content, .container, #content, #main');
        containers.forEach(container => {
            this.originalStyles.set(container, container.style.cssText);
            container.classList.add(`dyslexia-theme-${this.settings.theme}`);
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new DyslexiaTransformer();
    });
} else {
    new DyslexiaTransformer();
}
