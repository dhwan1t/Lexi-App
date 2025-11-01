# 🎨 Extension Assets Setup Guide

This guide helps you set up all required assets for the browser extension.

## 📦 Required Assets

1. **Extension Icons** (4 sizes)
2. **Dyslexia-Friendly Fonts** (3 fonts)

## 🖼️ Extension Icons

### Option 1: Generate from SVG (Recommended)

We've provided an SVG template at `icons/icon.svg`. Convert it to PNGs:

#### Using Online Tool

1. Go to https://cloudconvert.com/svg-to-png
2. Upload `extension/icons/icon.svg`
3. Convert to these sizes:
   - 16x16 → Save as `icon16.png`
   - 32x32 → Save as `icon32.png`
   - 48x48 → Save as `icon48.png`
   - 128x128 → Save as `icon128.png`
4. Move all PNGs to `extension/icons/` folder

#### Using ImageMagick (Command Line)

```bash
cd extension/icons

# Install ImageMagick (if not installed)
# Ubuntu/Debian: sudo apt-get install imagemagick
# macOS: brew install imagemagick
# Windows: Download from https://imagemagick.org/

# Generate all sizes
convert icon.svg -resize 16x16 icon16.png
convert icon.svg -resize 32x32 icon32.png
convert icon.svg -resize 48x48 icon48.png
convert icon.svg -resize 128x128 icon128.png
```

#### Using Inkscape (GUI)

1. Install Inkscape: https://inkscape.org/
2. Open `icon.svg` in Inkscape
3. For each size:
   - File → Export PNG Image
   - Set width and height (16, 32, 48, 128)
   - Save as respective filename
   - Export

### Option 2: Use Icon Generator Services

1. **RealFaviconGenerator**: https://realfavicongenerator.net/
   - Upload `icon.svg`
   - Generate all sizes automatically
   - Download and extract to `extension/icons/`

2. **Favicon.io**: https://favicon.io/
   - Upload SVG or create new
   - Download icon pack
   - Rename and move to `extension/icons/`

### Option 3: Create Custom Icons

Use any design tool (Figma, Sketch, Photoshop, GIMP):

1. Create a 128x128 canvas
2. Design your icon with these guidelines:
   - Simple, recognizable design
   - Works well at small sizes
   - Clear on light and dark backgrounds
   - Represents reading/learning
   - Uses accessible colors
3. Export as PNG at 128x128
4. Resize to create smaller versions
5. Save all sizes in `extension/icons/`

**Icon Requirements:**
- Format: PNG
- Transparency: Yes (alpha channel)
- Color Mode: RGB
- Max file size: 50KB per icon
- Sharp edges (no blur)

## 📚 Dyslexia-Friendly Fonts

### Required Fonts

1. **Lexend** - Modern, clean, highly readable
2. **OpenDyslexic** - Specifically designed for dyslexia
3. **Comic Neue** - Friendly, casual alternative

### Download Links

#### 1. Lexend Font

**Source**: Google Fonts (Free, Open Source)

```bash
# Download Lexend
cd extension/fonts
wget https://github.com/google/fonts/raw/main/ofl/lexend/Lexend%5Bwght%5D.ttf

# Or download manually:
# Visit: https://fonts.google.com/specimen/Lexend
# Click "Download family"
# Extract Lexend-Regular.ttf
```

**Manual Download**:
1. Visit https://fonts.google.com/specimen/Lexend
2. Click "Download family"
3. Extract `Lexend-Regular.ttf`
4. Place in `extension/fonts/`

#### 2. OpenDyslexic Font

**Source**: OpenDyslexic.org (Free for personal/commercial use)

```bash
# Download OpenDyslexic
cd extension/fonts
wget https://github.com/antijingoist/opendyslexic/releases/download/v2.001/opendyslexic-0.91.12-11-02-2021.zip

# Or download manually:
# Visit: https://opendyslexic.org/
# Click "Download" button
# Extract OpenDyslexic-Regular.otf
```

**Manual Download**:
1. Visit https://opendyslexic.org/
2. Click "Download" button
3. Extract `OpenDyslexic-Regular.otf` (or `.ttf`)
4. Place in `extension/fonts/`

#### 3. Comic Neue Font

**Source**: Comic Neue (Free, Open Source)

```bash
# Download Comic Neue
cd extension/fonts
wget http://comicneue.com/comic-neue.zip

# Or download manually:
# Visit: http://comicneue.com/
# Click "Download Comic Neue"
# Extract ComicNeue-Regular.otf
```

**Manual Download**:
1. Visit http://comicneue.com/
2. Click "Download Comic Neue"
3. Extract `ComicNeue-Regular.otf`
4. Place in `extension/fonts/`

### Convert Fonts to WOFF2 Format

WOFF2 is the optimal web font format (smaller size, better performance).

#### Using Online Converter (Easiest)

1. Go to https://cloudconvert.com/ttf-to-woff2
2. Upload each font file (.ttf or .otf)
3. Convert to WOFF2
4. Download and rename:
   - `Lexend-Regular.woff2`
   - `OpenDyslexic-Regular.woff2`
   - `ComicNeue-Regular.woff2`
5. Place in `extension/fonts/`

#### Using FontSquirrel Webfont Generator

1. Go to https://www.fontsquirrel.com/tools/webfont-generator
2. Upload your font files
3. Select "Optimal" preset
4. Check "WOFF2" only
5. Download kit
6. Extract .woff2 files to `extension/fonts/`

#### Using Command Line Tools

**Install woff2 tools:**

```bash
# Ubuntu/Debian
sudo apt-get install woff2

# macOS
brew install woff2

# Windows: Download from https://github.com/google/woff2
```

**Convert fonts:**

```bash
cd extension/fonts

# Convert TTF/OTF to WOFF2
woff2_compress Lexend-Regular.ttf
woff2_compress OpenDyslexic-Regular.otf
woff2_compress ComicNeue-Regular.otf

# Rename if needed
mv Lexend-Regular.ttf.woff2 Lexend-Regular.woff2
mv OpenDyslexic-Regular.otf.woff2 OpenDyslexic-Regular.woff2
mv ComicNeue-Regular.otf.woff2 ComicNeue-Regular.woff2
```

### Alternative: Use Google Fonts CSS Import (Not Recommended for Extensions)

If you can't get WOFF2 files, you can use Google Fonts CDN:

```css
/* In content.css, replace @font-face rules with: */
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&display=swap');
```

**Note**: This requires internet connection and may be slower.

## 📁 Final Directory Structure

After setup, your structure should look like:

```
extension/
├── icons/
│   ├── icon.svg          ✅ (source file)
│   ├── icon16.png        ✅ Required
│   ├── icon32.png        ✅ Required
│   ├── icon48.png        ✅ Required
│   └── icon128.png       ✅ Required
└── fonts/
    ├── Lexend-Regular.woff2        ✅ Required
    ├── OpenDyslexic-Regular.woff2  ✅ Required
    └── ComicNeue-Regular.woff2     ✅ Required
```

## ✅ Verification Checklist

### Icons
- [ ] All 4 PNG files exist
- [ ] Files are correct sizes (16, 32, 48, 128)
- [ ] Files are under 50KB each
- [ ] Icons have transparent background
- [ ] Icons are visually clear at all sizes

### Fonts
- [ ] All 3 WOFF2 files exist
- [ ] Files are in `extension/fonts/` directory
- [ ] File names match exactly:
  - `Lexend-Regular.woff2`
  - `OpenDyslexic-Regular.woff2`
  - `ComicNeue-Regular.woff2`
- [ ] Files are under 200KB each
- [ ] Fonts load correctly in extension

### Testing
- [ ] Load extension in browser
- [ ] No console errors about missing assets
- [ ] Extension icon displays in toolbar
- [ ] Fonts apply correctly to pages
- [ ] All font options work in dropdown

## 🐛 Troubleshooting

### Icons Not Showing
- Check file names are exact (case-sensitive)
- Verify files are PNG format
- Check file permissions (readable)
- Reload extension in browser

### Fonts Not Loading
- Verify WOFF2 format (not TTF/OTF)
- Check file paths in `content.css`
- Check browser console for 404 errors
- Verify font files are under 200KB
- Try different font converter

### Large File Sizes
- Use WOFF2 format (smallest)
- Use only Regular weight
- Remove unnecessary characters/glyphs
- Use font subsetting tools

## 📚 Additional Resources

- **ImageMagick Documentation**: https://imagemagick.org/
- **Font Squirrel**: https://www.fontsquirrel.com/
- **WOFF2 GitHub**: https://github.com/google/woff2
- **Chrome Extension Icons**: https://developer.chrome.com/docs/extensions/mv3/manifest/icons/

## 🎯 Quick Setup Script

Save this as `setup-assets.sh` in the extension folder:

```bash
#!/bin/bash

echo "🎨 Setting up extension assets..."

# Create directories
mkdir -p icons fonts

# Navigate to icons
cd icons

# Generate icons from SVG (requires ImageMagick)
if command -v convert &> /dev/null; then
    echo "📦 Generating icons..."
    convert icon.svg -resize 16x16 icon16.png
    convert icon.svg -resize 32x32 icon32.png
    convert icon.svg -resize 48x48 icon48.png
    convert icon.svg -resize 128x128 icon128.png
    echo "✅ Icons generated successfully!"
else
    echo "⚠️  ImageMagick not found. Please install or generate icons manually."
fi

cd ..

echo ""
echo "📚 Please download fonts manually:"
echo "1. Lexend: https://fonts.google.com/specimen/Lexend"
echo "2. OpenDyslexic: https://opendyslexic.org/"
echo "3. Comic Neue: http://comicneue.com/"
echo ""
echo "Convert to WOFF2 and place in extension/fonts/"
echo ""
echo "✅ Setup complete! Check ASSETS_SETUP.md for details."
```

Run with:
```bash
chmod +x setup-assets.sh
./setup-assets.sh
```

---

**Need Help?**  
- Check the troubleshooting section above
- Review extension console for errors
- See TESTING_GUIDE.md for common issues
- Open an issue on GitHub

**Version**: 1.0.0  
**Last Updated**: 2025-10-30

