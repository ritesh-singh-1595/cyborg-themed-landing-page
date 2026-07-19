# NeuroTech Cyborg Systems Inc. — Landing Page

## Setup (Required for Images)

The landing page uses custom AI-generated futuristic scan images. Since browsers block cross-directory `file://` access, you need to copy the images to the `assets/` folder first.

### Option 1: Run `setup.bat` (Double-Click)
Double-click [setup.bat](setup.bat) to automatically copy all assets:
```
setup.bat
```
Then open `index.html` in your browser.

### Option 2: Serve via localhost (Recommended)
```bash
npx serve . -l 3000
```
Then visit: http://localhost:3000

### Option 3: Manual Copy
Copy these files to the `assets/` folder:
| Source | Destination |
|---|---|
| `C:\Users\Yoga Slim 7\.gemini\antigravity-ide\brain\5e8dfa3d-85e0-414f-82d5-ba3e10abf377\quick_info_body_scan_1784469253271.png` | `assets\body_scan.png` |
| `C:\Users\Yoga Slim 7\.gemini\antigravity-ide\brain\5e8dfa3d-85e0-414f-82d5-ba3e10abf377\neural_interface_brain_scan_1784469266579.png` | `assets\brain_scan.png` |
| `C:\Users\Yoga Slim 7\.gemini\antigravity-ide\brain\5e8dfa3d-85e0-414f-82d5-ba3e10abf377\cyborg_hero_1784468749267.png` | `assets\cyborg_hero.png` |
| `C:\Users\Yoga Slim 7\.gemini\antigravity-ide\brain\5e8dfa3d-85e0-414f-82d5-ba3e10abf377\cyborg_avatar_1784468763339.png` | `assets\cyborg_avatar.png` |

## Files
- `index.html` — Main landing page
- `index.css` — Styling (CRT glow, Win98 cyber windows, grid animations)
- `index.js` — Interactions (uptime timer, terminal typing, wave charts)
- `assets/` — Image assets folder
- `setup.bat` — One-click asset copy script
