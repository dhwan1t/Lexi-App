# 🧪 Browser Extension Testing Guide

## Prerequisites

- Chrome/Chromium-based browser (Chrome, Edge, Brave) version 88 or higher
- OR Firefox Developer Edition (for Firefox testing)
- Developer mode enabled in browser

## Installation for Testing

### Chrome/Edge/Brave

1. **Open Extension Management**
   - Chrome: Navigate to `chrome://extensions/`
   - Edge: Navigate to `edge://extensions/`
   - Brave: Navigate to `brave://extensions/`

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load Extension**
   - Click "Load unpacked"
   - Navigate to the `/extension` folder in your project
   - Select the folder and click "Open"

4. **Verify Installation**
   - Extension icon should appear in the toolbar
   - Extension should be listed in the extensions page
   - No errors should appear in the console

### Firefox (Optional)

1. **Open Debugging Page**
   - Navigate to `about:debugging#/runtime/this-firefox`

2. **Load Temporary Add-on**
   - Click "Load Temporary Add-on..."
   - Navigate to the `/extension` folder
   - Select `manifest.json`

3. **Verify Installation**
   - Extension should appear in the list
   - Icon should appear in toolbar

## 🔍 Functional Testing Checklist

### 1. Installation & Initialization

- [ ] Extension installs without errors
- [ ] Extension icon appears in toolbar
- [ ] No console errors on installation
- [ ] Default settings are loaded correctly
- [ ] Welcome page opens (optional)

### 2. Popup Interface

#### Toggle Switch
- [ ] Click extension icon to open popup
- [ ] Popup displays correctly (360px width)
- [ ] Toggle switch is OFF by default
- [ ] Clicking toggle enables extension
- [ ] Quick settings panel appears when enabled
- [ ] Toggle switch changes color when active

#### Font Selection
- [ ] Font dropdown displays all options (Lexend, OpenDyslexic, Comic Neue, Default)
- [ ] Changing font updates page immediately
- [ ] Font changes persist after closing popup

#### Font Size
- [ ] Font size slider displays current value (18px default)
- [ ] Moving slider updates font size (12-32px range)
- [ ] Font size value updates in real-time
- [ ] Changes apply immediately to page

#### Theme Selection
- [ ] Theme dropdown shows all options (Light, Dark, Sepia)
- [ ] Changing theme applies to page immediately
- [ ] Theme persists after closing popup
- [ ] Theme colors are correct:
  - Light: White background, dark text
  - Dark: Dark background, light text
  - Sepia: Beige background, brown text

#### Checkboxes
- [ ] "Highlight Links" checkbox works
- [ ] Links are highlighted when enabled
- [ ] "Increase Spacing" checkbox works
- [ ] Text spacing increases when enabled

#### Action Buttons
- [ ] "Open Web App" button opens localhost:3000/lexi-tool
- [ ] "Reset Page" button appears when enabled
- [ ] "Reset Page" removes all transformations

### 3. Page Transformation

#### Basic Transformation
- [ ] Navigate to a test page (e.g., Wikipedia, Medium article)
- [ ] Enable extension
- [ ] Page text transforms immediately
- [ ] Font changes apply correctly
- [ ] Font size adjusts properly
- [ ] Spacing adjusts when enabled

#### Text Elements
Test that transformation applies to:
- [ ] Paragraphs (`<p>`)
- [ ] Headings (`<h1>` through `<h6>`)
- [ ] List items (`<li>`)
- [ ] Table cells (`<td>`, `<th>`)
- [ ] Blockquotes
- [ ] Span elements
- [ ] Div elements with text

#### Link Highlighting
- [ ] Links are visually highlighted (blue tint background)
- [ ] Underline is present and colored
- [ ] Hover state works correctly
- [ ] Links remain clickable

### 4. Text-to-Speech (TTS)

#### Basic TTS
- [ ] Click TTS button in floating controls
- [ ] Page starts reading aloud
- [ ] Status indicator shows "Reading Page..."
- [ ] TTS stops at end of page
- [ ] Status indicator disappears

#### TTS Controls
- [ ] Click TTS button again to stop
- [ ] Selection TTS: Select text → Alt+Shift+S
- [ ] Only selected text is read
- [ ] TTS respects rate, pitch, volume settings

#### TTS Keyboard Shortcuts
- [ ] Alt+Shift+T: Toggle TTS
- [ ] Alt+Shift+S: Speak selection

### 5. Reading Highlight Feature

#### Line Highlighting
- [ ] Click highlight button in floating controls
- [ ] Current line is highlighted
- [ ] Alt+Arrow Down: Move to next line
- [ ] Alt+Arrow Up: Move to previous line
- [ ] Page scrolls automatically to current line

#### Word Highlighting (if implemented)
- [ ] Word-by-word highlighting during TTS
- [ ] Current word is highlighted in yellow
- [ ] Highlight follows TTS progression

### 6. Keyboard Shortcuts

Test all keyboard shortcuts:
- [ ] Alt+Shift+D: Toggle extension on/off
- [ ] Alt+Shift+T: Start/stop TTS
- [ ] Alt+Shift+H: Toggle highlight mode
- [ ] Alt+Shift+R: Reset page
- [ ] Alt+Shift+S: Speak selected text
- [ ] Alt+Arrow Keys: Navigate highlights

### 7. Floating Controls

- [ ] Floating controls appear when extension is enabled
- [ ] Controls are positioned bottom-right
- [ ] Controls stay on top (z-index)
- [ ] All buttons are responsive
- [ ] Hover effects work correctly
- [ ] Active states show properly

### 8. Status Indicator

- [ ] Status indicator appears top-right
- [ ] Shows correct messages:
  - "Dyslexia Mode Active"
  - "Reading Page..."
  - "TTS Stopped"
  - "Highlight: line/word/none"
- [ ] Auto-hides after specified duration
- [ ] Fade-out animation works smoothly

### 9. Settings Persistence

- [ ] Close popup, reopen → Settings persist
- [ ] Close tab, reopen → Settings persist
- [ ] Disable extension, enable → Settings persist
- [ ] Restart browser → Settings persist

### 10. Cross-Tab Synchronization

- [ ] Open two tabs
- [ ] Change settings in one tab
- [ ] Settings apply to both tabs immediately
- [ ] Toggle in one tab affects both tabs

## 🌐 Compatibility Testing

### Website Types

Test on various website types:

1. **News Sites**
   - [ ] BBC News (https://www.bbc.com/news)
   - [ ] CNN (https://www.cnn.com)

2. **Blogging Platforms**
   - [ ] Medium (https://medium.com)
   - [ ] WordPress blog

3. **Educational**
   - [ ] Wikipedia (https://www.wikipedia.org)
   - [ ] Khan Academy

4. **Social Media**
   - [ ] Twitter/X (https://twitter.com)
   - [ ] Reddit (https://reddit.com)

5. **Documentation**
   - [ ] MDN Web Docs (https://developer.mozilla.org)
   - [ ] GitHub README pages

### Page Layouts

Test with:
- [ ] Single column layouts
- [ ] Multi-column layouts
- [ ] Fixed width layouts
- [ ] Responsive layouts
- [ ] Dark mode websites
- [ ] Websites with custom fonts

### Edge Cases

- [ ] Pages with minimal text
- [ ] Pages with large amounts of text
- [ ] Pages with embedded iframes
- [ ] Single-page applications (SPAs)
- [ ] Pages with lazy-loaded content
- [ ] Pages with dynamic content updates

## 🚀 Performance Testing

### Load Time
- [ ] Extension loads in < 50ms
- [ ] Content script impact < 100ms
- [ ] No visible delay when enabling

### Memory Usage
- [ ] Check Task Manager/Activity Monitor
- [ ] Memory usage < 50MB
- [ ] No memory leaks after extended use

### Responsiveness
- [ ] Page remains scrollable
- [ ] No lag when typing
- [ ] Smooth animations (60fps)
- [ ] No freezing or stuttering

### Console Errors
- [ ] No JavaScript errors
- [ ] No CSS warnings
- [ ] No network errors
- [ ] No security warnings

## ♿ Accessibility Testing

### Keyboard Navigation
- [ ] Tab through all popup controls
- [ ] Enter/Space activates buttons
- [ ] Focus indicators are visible
- [ ] No keyboard traps

### Screen Readers
Test with screen reader (NVDA, JAWS, VoiceOver):
- [ ] Extension name is announced
- [ ] All controls are labeled
- [ ] Status changes are announced
- [ ] ARIA labels are correct

### High Contrast
- [ ] Enable high contrast mode
- [ ] Extension is still usable
- [ ] All text is readable
- [ ] Controls are visible

### Reduced Motion
- [ ] Enable reduced motion preference
- [ ] Animations are disabled
- [ ] Transitions are minimal
- [ ] Functionality still works

## 🐛 Bug Reporting Template

When you find a bug, report it using this template:

```markdown
### Bug Description
[Clear description of the issue]

### Steps to Reproduce
1. Step one
2. Step two
3. Step three

### Expected Behavior
[What should happen]

### Actual Behavior
[What actually happens]

### Environment
- Browser: [Chrome/Edge/Firefox]
- Browser Version: [e.g., 120.0.6099.109]
- OS: [Windows/Mac/Linux]
- Extension Version: 1.0.0

### Screenshots/Video
[If applicable]

### Console Errors
[Any errors from console]

### Additional Context
[Any other relevant information]
```

## 📊 Test Results Tracking

Create a spreadsheet or document to track test results:

| Test Case | Status | Browser | Notes |
|-----------|--------|---------|-------|
| Popup displays | ✅ | Chrome | - |
| Font selection | ✅ | Chrome | - |
| TTS playback | ❌ | Chrome | Voice selection not working |
| ... | ... | ... | ... |

## ✅ Final Checklist

Before considering testing complete:

- [ ] All functional tests pass
- [ ] Tested on at least 5 different websites
- [ ] Tested on at least 2 browsers
- [ ] No console errors
- [ ] No memory leaks
- [ ] All keyboard shortcuts work
- [ ] Settings persist correctly
- [ ] Documentation is accurate
- [ ] Known issues are documented

## 🎯 Next Steps

After completing testing:

1. **Fix Critical Bugs**: Address any blocking issues
2. **Document Known Issues**: Create list of non-critical bugs
3. **Performance Optimization**: Address any performance concerns
4. **User Testing**: Get feedback from actual users with dyslexia
5. **Prepare for Release**: Package extension for store submission

## 📞 Support

If you encounter issues during testing:
- Check the console for errors
- Review the EXTENSION_PLAN.md
- Check the implementation files for comments
- Open an issue on GitHub

---

**Testing Version**: 1.0.0  
**Last Updated**: 2025-10-30  
**Maintained by**: Development Team

