#!/usr/bin/env node

/**
 * Icon Generator Script
 * 
 * This script generates placeholder PNG icons for the browser extension.
 * It creates simple colored circles with text as a temporary solution.
 * 
 * Usage: node generate-icons.js
 * 
 * For production, replace with professional icons following ASSETS_SETUP.md
 */

const fs = require('fs');
const path = require('path');

const sizes = [16, 32, 48, 128];
const iconsDir = path.join(__dirname, 'icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate SVG for each size
sizes.forEach(size => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <!-- Background circle -->
  <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 1}" fill="#3B82F6"/>
  
  <!-- Book icon (simplified) -->
  <rect x="${size * 0.25}" y="${size * 0.25}" width="${size * 0.2}" height="${size * 0.5}" rx="${size * 0.03}" fill="white" opacity="0.9"/>
  <rect x="${size * 0.55}" y="${size * 0.25}" width="${size * 0.2}" height="${size * 0.5}" rx="${size * 0.03}" fill="white" opacity="0.9"/>
  
  <!-- Highlight line -->
  <rect x="${size * 0.2}" y="${size * 0.45}" width="${size * 0.6}" height="${size * 0.06}" rx="${size * 0.03}" fill="#FFB800"/>
</svg>`;

  const filename = path.join(iconsDir, `icon${size}.svg`);
  fs.writeFileSync(filename, svg);
  console.log(`✅ Generated ${filename}`);
});

console.log('\n📝 Note: These are SVG placeholders.');
console.log('💡 To convert to PNG, follow instructions in ASSETS_SETUP.md');
console.log('🎨 For production, use professional icons.\n');

