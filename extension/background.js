// Background script for the Dyslexia Learning Companion extension

class ExtensionBackground {
    constructor() {
        this.init();
    }

    init() {
        this.setupInstallHandler();
        this.setupActionHandler();
        this.setupStorageHandler();
    }

    setupInstallHandler() {
        chrome.runtime.onInstalled.addListener((details) => {
            if (details.reason === 'install') {
                this.onFirstInstall();
            } else if (details.reason === 'update') {
                this.onUpdate(details.previousVersion);
            }
        });
    }

    async onFirstInstall() {
        console.log('Dyslexia Learning Companion installed');
        
        // Set default settings
        const defaultSettings = {
            enabled: false,
            font: 'lexend',
            fontSize: 18,
            theme: 'light',
            highlightLinks: true,
            increaseSpacing: true,
            showWelcome: true
        };

        try {
            await chrome.storage.sync.set({ dyslexiaSettings: defaultSettings });
            
            // Open welcome page
            chrome.tabs.create({
                url: 'http://localhost:3000/lexi-tool',
                active: true
            });
        } catch (error) {
            console.error('Failed to set default settings:', error);
        }
    }

    onUpdate(previousVersion) {
        console.log(`Dyslexia Learning Companion updated from ${previousVersion}`);
        // Handle any migration logic here if needed
    }

    setupActionHandler() {
        // Handle extension icon click
        chrome.action.onClicked.addListener(async (tab) => {
            // This will open the popup, but we can add additional logic here if needed
            console.log('Extension icon clicked on tab:', tab.url);
        });
    }

    setupStorageHandler() {
        // Listen for storage changes to sync across tabs
        chrome.storage.onChanged.addListener((changes, namespace) => {
            if (namespace === 'sync' && changes.dyslexiaSettings) {
                this.broadcastSettingsChange(changes.dyslexiaSettings.newValue);
            }
        });
    }

    async broadcastSettingsChange(newSettings) {
        try {
            // Get all tabs
            const tabs = await chrome.tabs.query({});
            
            // Send updated settings to all content scripts
            for (const tab of tabs) {
                try {
                    await chrome.tabs.sendMessage(tab.id, {
                        action: 'updateSettings',
                        settings: newSettings
                    });
                } catch (error) {
                    // Tab might not have content script loaded, ignore error
                    console.log(`Could not send message to tab ${tab.id}:`, error.message);
                }
            }
        } catch (error) {
            console.error('Failed to broadcast settings change:', error);
        }
    }

    // Context menu setup (optional feature)
    setupContextMenu() {
        chrome.contextMenus.create({
            id: 'dyslexia-transform-selection',
            title: 'Make selection dyslexia-friendly',
            contexts: ['selection']
        });

        chrome.contextMenus.onClicked.addListener(async (info, tab) => {
            if (info.menuItemId === 'dyslexia-transform-selection') {
                try {
                    await chrome.tabs.sendMessage(tab.id, {
                        action: 'transformSelection',
                        selectedText: info.selectionText
                    });
                } catch (error) {
                    console.error('Failed to transform selection:', error);
                }
            }
        });
    }
}

// Initialize background script
new ExtensionBackground();
