# Dyslexia-Friendly Fonts

This directory contains dyslexia-friendly fonts used by the application.

## Included Fonts

### OpenDyslexic
- **License**: Creative Commons Attribution 3.0 Unported License
- **Website**: https://opendyslexic.org/
- **Description**: Specifically designed to increase reading proficiency for readers with dyslexia
- **Files**: 
  - OpenDyslexic-Regular.woff2
  - OpenDyslexic-Regular.woff
  - OpenDyslexic-Bold.woff2
  - OpenDyslexic-Bold.woff

### Web Fonts (Loaded via Google Fonts)
- **Lexend**: Designed to improve reading proficiency
- **Comic Neue**: A more casual, readable alternative to Comic Sans

## Installation

To use local font files instead of web fonts:

1. Download OpenDyslexic from https://opendyslexic.org/
2. Place the font files in this directory
3. Update the font paths in `src/app/globals.css`

## Font Loading Strategy

The application uses a progressive font loading strategy:
1. System fonts load immediately
2. Web fonts load asynchronously
3. Local fonts (if available) take priority
4. Fallback to system fonts if web fonts fail

## Accessibility Notes

- All fonts maintain proper contrast ratios
- Font sizes are scalable and respect user preferences
- Letter spacing and line height are optimized for dyslexia
- Fonts support multiple languages and character sets
