// Extension popup functionality
class ExtensionPopup {
    constructor() {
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
        this.setupEventListeners();
        this.updateUI();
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

    async saveSettings() {
        try {
            await chrome.storage.sync.set({ dyslexiaSettings: this.settings });
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    }

    setupEventListeners() {
        // Toggle extension
        const enableToggle = document.getElementById('enableExtension');
        enableToggle.addEventListener('change', (e) => {
            this.settings.enabled = e.target.checked;
            this.saveSettings();
            this.updateUI();
            this.sendMessageToContentScript();
        });

        // Font selection
        const fontSelect = document.getElementById('fontSelect');
        fontSelect.addEventListener('change', (e) => {
            this.settings.font = e.target.value;
            this.saveSettings();
            this.sendMessageToContentScript();
        });

        // Font size
        const fontSizeRange = document.getElementById('fontSizeRange');
        const fontSizeValue = document.getElementById('fontSizeValue');
        fontSizeRange.addEventListener('input', (e) => {
            this.settings.fontSize = parseInt(e.target.value);
            fontSizeValue.textContent = `${this.settings.fontSize}px`;
            this.saveSettings();
            this.sendMessageToContentScript();
        });

        // Theme selection
        const themeSelect = document.getElementById('themeSelect');
        themeSelect.addEventListener('change', (e) => {
            this.settings.theme = e.target.value;
            this.saveSettings();
            this.sendMessageToContentScript();
        });

        // Highlight links
        const highlightLinks = document.getElementById('highlightLinks');
        highlightLinks.addEventListener('change', (e) => {
            this.settings.highlightLinks = e.target.checked;
            this.saveSettings();
            this.sendMessageToContentScript();
        });

        // Increase spacing
        const increaseSpacing = document.getElementById('increaseSpacing');
        increaseSpacing.addEventListener('change', (e) => {
            this.settings.increaseSpacing = e.target.checked;
            this.saveSettings();
            this.sendMessageToContentScript();
        });

        // Open web app
        const openWebApp = document.getElementById('openWebApp');
        openWebApp.addEventListener('click', () => {
            chrome.tabs.create({ url: 'http://localhost:3000/lexi-tool' });
        });

        // Reset page
        const resetPage = document.getElementById('resetPage');
        resetPage.addEventListener('click', () => {
            this.settings.enabled = false;
            this.saveSettings();
            this.updateUI();
            this.sendMessageToContentScript({ action: 'reset' });
        });
    }

    updateUI() {
        // Update toggle
        document.getElementById('enableExtension').checked = this.settings.enabled;
        
        // Show/hide quick settings
        const quickSettings = document.getElementById('quickSettings');
        const resetButton = document.getElementById('resetPage');
        
        if (this.settings.enabled) {
            quickSettings.style.display = 'block';
            resetButton.style.display = 'block';
        } else {
            quickSettings.style.display = 'none';
            resetButton.style.display = 'none';
        }

        // Update form values
        document.getElementById('fontSelect').value = this.settings.font;
        document.getElementById('fontSizeRange').value = this.settings.fontSize;
        document.getElementById('fontSizeValue').textContent = `${this.settings.fontSize}px`;
        document.getElementById('themeSelect').value = this.settings.theme;
        document.getElementById('highlightLinks').checked = this.settings.highlightLinks;
        document.getElementById('increaseSpacing').checked = this.settings.increaseSpacing;
    }

    async sendMessageToContentScript(extraData = {}) {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            await chrome.tabs.sendMessage(tab.id, {
                action: 'updateSettings',
                settings: this.settings,
                ...extraData
            });
        } catch (error) {
            console.error('Failed to send message to content script:', error);
        }
    }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ExtensionPopup();
});
