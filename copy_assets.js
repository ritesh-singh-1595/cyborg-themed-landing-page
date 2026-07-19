const fs = require('fs');
const path = require('path');

const SRC_DIR = 'C:\\Users\\Yoga Slim 7\\.gemini\\antigravity-ide\\brain\\5e8dfa3d-85e0-414f-82d5-ba3e10abf377';
const DEST_DIR = path.join(__dirname, 'assets');

if (!fs.existsSync(DEST_DIR)) fs.mkdirSync(DEST_DIR, { recursive: true });

const files = [
  ['quick_info_body_scan_1784469253271.png', 'body_scan.png'],
  ['neural_interface_brain_scan_1784469266579.png', 'brain_scan.png'],
  ['cyborg_hero_1784468749267.png', 'cyborg_hero.png'],
  ['cyborg_avatar_1784468763339.png', 'cyborg_avatar.png'],
];

files.forEach(([src, dest]) => {
  const srcPath = path.join(SRC_DIR, src);
  const destPath = path.join(DEST_DIR, dest);
  fs.copyFileSync(srcPath, destPath);
  console.log(`Copied: ${dest}`);
});

console.log('All assets copied successfully!');
