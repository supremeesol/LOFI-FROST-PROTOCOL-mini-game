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

> **Live demo:** [lofifrost.vercel.app](https://lofifrost.vercel.app) · [lofifrost.fun](https://lofifrost.fun)

No install or sign-up is needed. A Sui wallet is optional. Connect Slush, Suiet, or another Wallet Standard Sui wallet to use your wallet address as your leaderboard profile. Connecting alone does not request a signature or affect gameplay; submitting a score asks the wallet to sign a personal message, with no transaction or gas fee.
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
- **Wallet profile and global leaderboard** — Sui wallets such as Slush and Suiet identify player profiles. View top scores by game mode and submit a score after a run by signing a personal message; no transaction or gas fee is needed.
- **Shop & upgrades** — spend your Sui coins on Rapid Cannon, Energy Core, Frost Plating and Snow Boots.
- **Power-ups** — Health Pack, Shield, Rapid Fire and Coin Magnet drops from fallen bears.
- **Mini-map and full map** — track the bears and landmarks.
- **Settings** — music and SFX volume, look sensitivity, graphics quality (Auto / Low / Medium / High) and a Commander on/off toggle. Auto quality lowers detail if your frame rate drops.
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
- **Vercel Functions + Neon Postgres** for the shared leaderboard and score storage
- **Node.js** to build the static `dist/` folder
- **Vercel** for static hosting

## 🚀 Run locally

```bash
# Install dependencies and build the static site into dist/
npm install
node build.js

# Copy `.env.example` to `.env.local` and add your Neon pooled connection string.
# Then run the app and API locally with the Vercel CLI:
npx vercel dev
```

Open the local address it prints. The leaderboard needs a Neon database configured in `.env.local`.

The supplied source archive does not include its Git remote URL, so clone from the repository URL once it is known.

## ☁️ Deploy to Vercel

1. Import the repository into Vercel. The static game is built from `dist/`, and the `/api/leaderboard` function is deployed from `api/leaderboard.js`.
2. Add the Neon pooled connection string as the `DATABASE_URL` Vercel environment variable. The API creates its leaderboard tables and index on first use. The board returns a setup message until this variable is configured.
3. Set `SITE_URL=https://lofifrost.fun` for share previews, then deploy. Add both `lofifrost.fun` and `lofifrost.vercel.app` to the Vercel project domains.
4. Check the preview by pasting your link into [opengraph.xyz](https://www.opengraph.xyz) or the X / Telegram composer. X caches cards, so a changed image can take a while to refresh.

## 📁 Project structure

```
.
├── index.html            # the whole game (engine, world, bears, HUD, audio)
├── api/leaderboard.js     # wallet-authenticated leaderboard API
├── build.js              # builds dist/ and fills in the share-preview URL
├── package.json          # build command and Sui signature verifier
├── vercel.json           # Vercel build + cache headers
├── sw.js                 # service worker
├── manifest.webmanifest  # home-screen install config
├── voice/                # Commander voice clips (mp3)
├── VOICE_SCRIPT.md       # shipped Commander clips and when they play
├── og-image.jpg          # share-preview image
├── .env.example          # Neon database and share URL configuration
└── icon-*.png, apple-touch-icon.png
```

The Commander uses the recorded clips listed in `VOICE_SCRIPT.md`; the game remains playable if audio files are unavailable.

Leaderboard entries are grouped by game mode. A wallet signature confirms the profile and submitted score, but the server does not replay or independently verify the game run.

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
