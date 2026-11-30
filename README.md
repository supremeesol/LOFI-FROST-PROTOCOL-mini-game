<div align="center">

# 🧊 LOFI: FROST PROTOCOL

**By [Supremee](https://x.com/supremeesol)**

### Snowbound Sui City. Bears are overrunning the town. Time to build like a Yeti.

A free 3D third-person shooter that runs entirely in your browser. Play as **Lofi the Yeti**, clear waves of bears, and take down the **Bear Market** boss.

**Built for the [CLAY Hackathon III](http://hackathon.lofitheyeti.com) on Sui** · Mini-game track

[🎮 Play the game](#-play) · [✨ Features](#-features) · [🕹️ Controls](#️-controls) · [🚀 Run & deploy](#-run-locally) · [📬 Contact](#-contact)

</div>

---

## 🎮 Play

> **Live demo:** `https://your-deployment-url.vercel.app` *(replace with your Vercel link)*

No install, no wallet, no sign-up. Open the link on desktop or mobile and hit **Start**.
On iPhone, open it in Safari → **Share → Add to Home Screen** and launch from the icon for fullscreen play.

## 📖 The story

The market crashed. The bears came down from the mountains and never left.

Now Sui City is buried in snow, and the only thing standing between the bears and the last vault of coins is one yeti with a plasma rifle. Lofi isn't a hero by choice. He's just the only one who didn't run.

Five waves. One boss. Hold the line, or the Bear Market takes everything.

## ✨ Features

- **Lofi the Yeti** — a custom character design: spiky white fur, blue goggles, navy hoodie with the glowing Sui logo, buckled boots and a neon rifle. Everything is built in code with Three.js, so there are no model files to download.
- **5 escalating waves** of bears that get tougher each round, spawning from different places around the city so you can't camp one spot.
- **"Bear Market" boss** — a giant crimson bear that slams the ground. Boss waves land on wave 3 and the final wave.
- **Snowbound Sui City** — an open 3D world with landmarks (Ice Mountain Lodge, Frozen Ice Cave, Snow Factory, Ranger Station, Igloo Village and more), falling snow and wind.
- **Commander voice** — a radio operator who briefs you each wave, calls bear directions and reacts when you're hurt or low on energy.
- **Shop & upgrades** — spend your Sui coins on Rapid Cannon, Energy Core, Frost Plating and Snow Boots.
- **Power-ups** — Health Pack, Shield, Rapid Fire and Coin Magnet drops from fallen bears.
- **Mini-map and full map** — track the bears and landmarks.
- **Settings** — music and SFX volume, look sensitivity, graphics quality (Auto / Low / Medium / High) and a Commander on/off toggle. Auto quality lowers detail if your frame rate drops.
- **Smart TV support** — plays on Samsung, LG, Android TV and Fire TV browsers with just the TV remote. The HUD is sized for the couch and kept inside the TV's safe area, and a gentle aim assist means the remote's number pad is enough to land shots.
- **Gamepad support** — plug in or pair an Xbox, PlayStation, Switch Pro or other standard controller and play with sticks and triggers. Menus work with the controller too.
- **Mobile-ready** — dedicated touch HUD with a movement stick and aim, jump, sprint and fire buttons, laid out to fit any screen.
- **Installable** — works as a home-screen app (PWA) with share-preview cards for X and Telegram.

## 🕹️ Controls

### Desktop

| Action | Input |
|---|---|
| Move | `W` `A` `S` `D` |
| Look | Mouse |
| Fire | Left click |
| Aim | Right click |
| Jump | `Space` |
| Sprint | `Shift` |
| Switch camera (3rd / 1st person) | `V` |
| Shop | `B` |
| Map | `Tab` |
| Pause | `P` |
| Mute | `M` |

### Smart TV remote

Open the game's link in your TV's web browser. TV mode switches on automatically.

| Action | Remote |
|---|---|
| Move forward / back | `2` / `8` (or `▲` / `▼`) |
| Turn left / right | `4` / `6` (or `◀` / `▶`) |
| Fire | `5` (or `OK`), hold to keep firing |
| Run | Hold `2` (or `3` to lock running on) |
| Jump | Double-tap `2` (or `1`) |
| Shop | `7` |
| Map | `9` |
| Switch camera | `0` |
| Pause | `BACK` or `PLAY/PAUSE` |
| Menus | `2` `8` `4` `6` (or the arrows) to move, `5` or `OK` to select, `BACK` to go back |

The colour buttons also work: `RED` jump, `GREEN` run lock, `YELLOW` shop, `BLUE` map.
While you hold fire, the game nudges your aim toward the nearest bear, so the number pad is enough to land shots. A controller also works on TVs that support one.
Add `?tv=1` to the link to force TV mode, or `?tv=0` to turn it off.

### Gamepad

Works with any standard controller (Xbox, PlayStation, Switch Pro and most others). Press any button once after connecting so the browser detects it.

| Action | Input |
|---|---|
| Move | Left stick |
| Look | Right stick |
| Fire | `RT` / `R1` |
| Aim | `LT` / `L1` |
| Jump | `A` / `✕` |
| Sprint | `B` / `○` or click left stick |
| Switch camera | `Y` / `△` |
| Shop | `X` / `□` |
| Map | `Select` / `Back` |
| Pause | `Start` |
| Menus | D-pad or left stick to move, `A` to select, `B` to go back |

### Mobile

Left thumb: movement stick. Right thumb: **Aim**, **Jump**, **Sprint** and **Fire** buttons. Camera, pause and shop buttons sit along the top.

## 🛠️ Tech stack

- **Three.js** for 3D rendering (embedded, so the game is one self-contained `index.html`)
- **Vanilla HTML / CSS / JavaScript**, with no framework and no bundler
- **Web Audio API** for sound effects and wind, plus an embedded music track
- **Service worker + web manifest** for install-to-home-screen support
- **esbuild** at build time, to convert the code for older TV browsers
- **Vercel** for static hosting

## 🚀 Run locally

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# install the build tool, then build into dist/
# (fills in the share-preview URL and makes the code work on older TV browsers)
npm install
node build.js

# serve it with any static server, for example:
npx serve dist
```

Then open the local address it prints. A static server is needed because the service worker doesn't run from `file://`.

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repo and import it at [vercel.com/new](https://vercel.com/new). No settings are needed, since `vercel.json` already sets the build command and output folder. Or run `npx vercel --prod` in this folder.
2. Share previews need an absolute URL. Vercel fills it in from your production domain automatically. If you add a custom domain, set an environment variable `SITE_URL=https://yourdomain.xyz` and redeploy.
3. Check the preview by pasting your link into [opengraph.xyz](https://www.opengraph.xyz) or the X / Telegram composer. X caches cards, so a changed image can take a while to refresh.

## 📁 Project structure

```
.
├── index.html            # the whole game (engine, world, bears, HUD, audio)
├── build.js              # builds dist/: share-preview URL + TV-browser compatibility
├── package.json          # build dependency (esbuild)
├── vercel.json           # Vercel build + cache headers
├── sw.js                 # service worker
├── manifest.webmanifest  # home-screen install config
├── voice/                # Commander voice clips (mp3)
├── VOICE_SCRIPT.md       # every Commander line and when it plays
├── og-image.jpg          # share-preview image
└── icon-*.png, apple-touch-icon.png
```

Missing Commander clips fall back to the device's built-in voice, so the game works with or without the `voice/` files.

## 📬 Contact

Built by **Supremee**, a freelance frontend and Web3 developer in the Solana and Sui ecosystems.

| | |
|---|---|
| 𝕏 / Twitter | [x.com/supremeesol](https://x.com/supremeesol) |
| Telegram | [t.me/supremeesol](https://t.me/supremeesol) |
| Email | [supremeesol5@gmail.com](mailto:supremeesol5@gmail.com) |

Open to freelance work: game and DApp frontends, Telegram bots, dashboards and interactive web experiences.

## ⚖️ Credits & disclaimer

Lofi the Yeti and the Sui name and logo belong to their respective owners. This is a community fan project made for the CLAY Hackathon III and is not officially affiliated with or endorsed by Sui or the Lofi team.
