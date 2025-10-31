# 🔌 Dyslexia Learning Companion - Browser Extension

Transform any webpage into a dyslexia-friendly reading experience with just one click.

## ✨ Features

### 🎨 Visual Enhancements
- **Dyslexia-Friendly Fonts**: Choose from Lexend, OpenDyslexic, or Comic Neue
- **Adjustable Font Size**: Scale text from 12px to 32px
- **Increased Spacing**: Enhance letter, word, and line spacing
- **Theme Options**: Light, Dark, or Sepia color schemes
- **Link Highlighting**: Make links more visible with colored backgrounds

### 🗣️ Text-to-Speech
- **Page Reading**: Listen to the entire page read aloud
- **Selection Reading**: Read only highlighted text
- **Speed Control**: Adjust reading rate and pitch
- **Word Highlighting**: Follow along with visual tracking

### 💡 Reading Aids
- **Line-by-Line Highlighting**: Focus on one line at a time
- **Word-by-Word Tracking**: Highlight individual words during TTS
- **Auto-Scroll**: Automatically scroll to current reading position
- **Focus Mode**: Dim surrounding text for concentration

### ⌨️ Keyboard Shortcuts
- `Alt+Shift+D`: Toggle extension on/off
- `Alt+Shift+T`: Start/stop text-to-speech
- `Alt+Shift+H`: Cycle highlight modes
- `Alt+Shift+R`: Reset page to original
- `Alt+Shift+S`: Speak selected text
- `Alt+Arrow Keys`: Navigate through highlights

## 📦 Installation

### From Source (Development)

1. **Clone the Repository**
   ```bash
   git clone https://github.com/ShresthChauhan431/lexi-app.git
   cd lexi-app/extension
   ```

2. **Load in Browser**

   **Chrome/Edge/Brave:**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `extension` folder

   **Firefox:**
   - Navigate to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on"
   - Select `manifest.json` from the `extension` folder

### From Chrome Web Store (Coming Soon)
*Extension will be available on the Chrome Web Store after review*

### From Firefox Add-ons (Coming Soon)
*Extension will be available on Firefox Add-ons after review*

## 🚀 Quick Start

1. **Install the Extension**
   - Follow installation instructions above
   - Extension icon appears in toolbar

2. **Navigate to Any Webpage**
   - Go to any text-heavy website (news, blog, Wikipedia, etc.)

3. **Enable the Extension**
   - Click the extension icon
   - Toggle the switch to "Enable on this page"

4. **Customize Settings**
   - Choose your preferred font
   - Adjust font size (default: 18px)
   - Select a theme (Light/Dark/Sepia)
   - Enable link highlighting
   - Enable increased spacing

5. **Use Advanced Features**
   - Click the 🔊 button for text-to-speech
   - Click the 💡 button for reading highlights
   - Use keyboard shortcuts for quick access

## 🎯 Use Cases

### For Students
- Read online textbooks and articles more easily
- Listen to study materials while taking notes
- Improve focus during long reading sessions
- Reduce eye strain with customizable themes

### For Professionals
- Process emails and documents more efficiently
- Listen to reports while multitasking
- Maintain focus during extended screen time
- Customize workspace for comfort

### For General Users
- Enjoy web content with less effort
- Reduce cognitive load during reading
- Accessible reading for all abilities
- Personalized reading experience

## ⚙️ Settings Reference

### Font Options
- **Lexend**: Modern, highly readable font designed for accessibility
- **OpenDyslexic**: Specifically designed for dyslexic readers
- **Comic Neue**: Friendly, casual font with excellent readability
- **Default**: Uses your browser's default font

### Font Size Range
- **Minimum**: 12px (compact reading)
- **Default**: 18px (comfortable reading)
- **Maximum**: 32px (large print)

### Themes
- **Light**: White background, dark text (best for bright environments)
- **Dark**: Dark background, light text (reduces eye strain)
- **Sepia**: Beige background, brown text (warm, paper-like feel)

### Spacing Options
- **Normal**: Standard spacing
- **Enhanced**: 1.2x letter spacing, 1.15x word spacing, 1.8x line height

### Highlight Modes
- **None**: No highlighting
- **Line**: Highlights current line being read
- **Word**: Highlights current word (during TTS)

## 🛠️ Technical Details

### Architecture
- **Manifest Version**: 3
- **Content Scripts**: Injected into all webpages
- **Background Service Worker**: Manages settings and cross-tab sync
- **Storage**: Chrome sync storage for settings persistence

### Permissions
- **activeTab**: Access current tab content
- **storage**: Save and sync settings
- **scripting**: Inject content scripts dynamically
- **host_permissions**: Transform any webpage

### File Structure
```
extension/
├── manifest.json           # Extension configuration
├── popup.html             # Extension popup interface
├── popup.js               # Popup logic
├── popup.css              # Popup styling
├── content-enhanced.js    # Main page transformation script
├── content.css            # Page transformation styles
├── background.js          # Service worker
├── lib/
│   ├── tts.js            # Text-to-speech engine
│   └── highlight.js      # Reading highlight engine
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── fonts/                # Dyslexia-friendly fonts
    ├── Lexend-Regular.woff2
    ├── OpenDyslexic-Regular.woff2
    └── ComicNeue-Regular.woff2
```

### Browser Compatibility
- ✅ Chrome 88+
- ✅ Edge 88+
- ✅ Brave 1.19+
- ✅ Opera 74+
- ⚠️ Firefox (requires minor manifest adjustments)
- ❌ Safari (not compatible with Manifest V3 yet)

## 🐛 Known Issues

1. **Font Loading**: Custom fonts may not load on first page load. Refresh the page if fonts don't appear.

2. **TTS on Some Pages**: Some websites block speech synthesis. Try selecting text and using Alt+Shift+S instead.

3. **Dynamic Content**: Pages with infinite scroll or dynamic loading may need extension re-activation.

4. **YouTube/Video Sites**: Extension may interfere with video controls. Disable on these sites if needed.

5. **PDF Files**: Extension doesn't work on PDF files opened directly in browser. Use the web app instead.

## 📝 Troubleshooting

### Extension Not Working
1. Check if extension is enabled in toolbar
2. Refresh the webpage
3. Check browser console for errors (F12)
4. Disable conflicting extensions
5. Reinstall the extension

### Fonts Not Displaying
1. Wait 2-3 seconds for fonts to load
2. Refresh the page
3. Try a different font option
4. Check browser console for font loading errors

### TTS Not Speaking
1. Check browser audio settings
2. Test TTS on a simple page (e.g., Wikipedia)
3. Try a different voice in browser settings
4. Check if page allows speech synthesis

### Settings Not Saving
1. Check Chrome sync is enabled
2. Check storage permissions
3. Try disabling and re-enabling extension
4. Clear extension storage and reconfigure

### Performance Issues
1. Disable extension on heavy websites
2. Reduce font size
3. Disable TTS when not needed
4. Close unused tabs

## 🔒 Privacy & Security

### Data Collection
- **None**: This extension does not collect any personal data
- **Local Storage Only**: All settings stored locally/in Chrome sync
- **No Analytics**: No tracking or analytics scripts
- **No External Requests**: Except for font loading from extension files

### Permissions Usage
- **activeTab**: Only to modify page appearance
- **storage**: Only for saving your preferences
- **scripting**: Only for applying transformations
- **No Data Leaves Your Browser**

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

### Development Setup
```bash
# Clone repository
git clone https://github.com/ShresthChauhan431/lexi-app.git
cd lexi-app/extension

# No build step required - load directly in browser
# Make changes to files
# Reload extension in browser to test

# Before submitting:
# - Test on multiple websites
# - Check for console errors
# - Verify all features work
# - Update documentation if needed
```

## 📚 Related Resources

- **Web Application**: Full-featured reading companion at http://localhost:3000/lexi-tool
- **Documentation**: See project docs in `/docs` folder
- **Issue Tracker**: Report bugs on GitHub
- **Support**: Check TESTING_GUIDE.md for common issues

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenDyslexic Font**: Created by Abelardo Gonzalez
- **Lexend Font**: Designed by Thomas Jockin
- **Comic Neue Font**: Created by Craig Rozynski
- **Web Speech API**: Mozilla and W3C contributors
- **Dyslexia Community**: For feedback and testing

## 📞 Support

### Questions?
- Check the [FAQ](#-troubleshooting) above
- Read the [TESTING_GUIDE.md](./TESTING_GUIDE.md)
- Review the [EXTENSION_PLAN.md](./EXTENSION_PLAN.md)

### Found a Bug?
- Check [Known Issues](#-known-issues)
- Search existing GitHub issues
- Create a new issue with details

### Feature Requests?
- Open a GitHub issue
- Tag as "enhancement"
- Describe use case and benefits

---

**Version**: 1.0.0  
**Author**: Shresth Chauhan  
**Last Updated**: 2025-10-30  
**Status**: Production Ready ✅

Made with ❤️ for accessible web reading

