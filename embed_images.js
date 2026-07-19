/**
 * embed_images.js
 * Reads PNG images and writes their base64 data URIs into the HTML.
 * Run once with: node embed_images.js
 */
const fs = require('fs');
const path = require('path');

const HTML_FILE = path.join(__dirname, 'index.html');
const BRAIN_DIR = 'C:\\Users\\Yoga Slim 7\\.gemini\\antigravity-ide\\brain\\5e8dfa3d-85e0-414f-82d5-ba3e10abf377';

const images = {
  BODY_SCAN_B64:   path.join(BRAIN_DIR, 'quick_info_body_scan_1784469253271.png'),
  BRAIN_SCAN_B64:  path.join(BRAIN_DIR, 'neural_interface_brain_scan_1784469266579.png'),
  HERO_B64:        path.join(BRAIN_DIR, 'cyborg_hero_1784468749267.png'),
  AVATAR_B64:      path.join(BRAIN_DIR, 'cyborg_avatar_1784468763339.png'),
};

console.log('Reading image files...');

const bodyScanB64   = fs.readFileSync(images.BODY_SCAN_B64).toString('base64');
const brainScanB64  = fs.readFileSync(images.BRAIN_SCAN_B64).toString('base64');
const heroB64       = fs.readFileSync(images.HERO_B64).toString('base64');
const avatarB64     = fs.readFileSync(images.AVATAR_B64).toString('base64');

console.log('Reading HTML...');
let html = fs.readFileSync(HTML_FILE, 'utf8');

// Replace body scan src
html = html.replace(
  /src="[^"]*quick_info_body_scan[^"]*"/,
  `src="data:image/png;base64,${bodyScanB64}"`
);

// Replace brain scan src
html = html.replace(
  /src="[^"]*neural_interface_brain_scan[^"]*"/,
  `src="data:image/png;base64,${brainScanB64}"`
);

// Replace hero src
html = html.replace(
  /src="[^"]*cyborg_hero[^"]*"/,
  `src="data:image/png;base64,${heroB64}"`
);

// Replace avatar src
html = html.replace(
  /src="[^"]*cyborg_avatar[^"]*"/,
  `src="data:image/png;base64,${avatarB64}"`
);

console.log('Writing updated HTML...');
fs.writeFileSync(HTML_FILE, html, 'utf8');
console.log('Done! All images embedded as base64 data URIs.');
