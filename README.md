<div align="center">

# LOFI: FROST PROTOCOL

### A 3D third-person shooter set in a frozen Sui City, played right in your browser.

Play as **Lofi the Yeti**, fight off the bears and take down the **Bear Market**.

**Built for [CLAY Hackathon III](http://hackathon.lofitheyeti.com) on Sui** · Mini-game track · by [supremeesol](https://x.com/supremeesol)

**[▶ Play at lofifrost.fun](https://lofifrost.fun)** · [Mirror](https://lofifrost.vercel.app)

<img src="docs/screenshots/menu.jpg" alt="Main menu: Lofi the Yeti running toward a pack of bears" width="100%">

[Screenshots](#-screenshots) · [Game modes](#-game-modes) · [Features](#-features) · [Controls](#️-controls) · [Run locally](#-run-locally) · [Contact](#-contact)

</div>

---

## 📖 The story

The market crashed. The bears came down from the mountains and never left.

Now Sui City is buried in snow, and the only thing standing between the bears and the last vault of coins is one yeti with a plasma cannon. Lofi isn't a hero by choice. He's just the only one who didn't run.

## 📸 Screenshots

| Bear Waves | Bear Market boss |
|:---:|:---:|
| <img src="docs/screenshots/bear-waves.jpg" alt="Lofi fighting bears in the snowy city"> | <img src="docs/screenshots/boss.jpg" alt="The crimson Bear Market boss on wave 3"> |
| **Mode select** | **Supply depot** |
| <img src="docs/screenshots/modes.jpg" alt="Choosing between four game modes"> | <img src="docs/screenshots/shop.jpg" alt="Upgrade shop between waves"> |
| **City map** | **Mobile touch controls** |
| <img src="docs/screenshots/map.jpg" alt="Full map showing bears, coins and the player"> | <img src="docs/screenshots/mobile.jpg" alt="Touch HUD with movement stick and action buttons"> |

## 🎯 Game modes

| Mode | Goal |
|---|---|
| **Bear Waves** | Survive five waves, with boss fights on waves 3 and 5 |
| **Frozen Vault** | Find three hidden keys, then open the vault |
| **Secret Cave** | Get past the guards and retrieve the relic |
| **Defuse Bear Bombs** | Find and defuse five bombs before time runs out |

## 🎮 How to play

No install or sign-up is needed. Open [lofifrost.fun](https://lofifrost.fun), choose a mode and press **Play**. Your plasma cannon runs on energy, so keep collecting SUI coins to stay in the fight.

On iPhone, open the game in Safari, tap **Share → Add to Home Screen** and launch it from the icon for fullscreen play. Touch play works best in landscape.

### Wallet and leaderboard (optional)

Connect Slush, Suiet or another Wallet Standard Sui wallet to use your address as your leaderboard profile. Connecting does not request a signature. Submitting a score asks you to sign a personal message, with no transaction or gas fee.

## ✨ Features

- **Lofi the Yeti in 3D** with spiky white fur, blue goggles, a navy hoodie with a glowing Sui logo and a plasma cannon, built in code with Three.js.
- **Escalating bear waves** with spawns from around the city, so you can't camp one spot.
- **Bear Market boss**, a giant crimson bear with a ground slam you have to jump over.
- **An open snowbound city** with landmarks such as Ice Mountain Lodge, Frozen Ice Cave, Snow Factory, Ranger Station and Igloo Village.
- **Commander radio voice** that briefs you and warns you when you're in trouble.
- **Shop and upgrades** between waves: Rapid Cannon, Energy Core, Frost Plating, Snow Boots and a Repair Kit.
- **Power-ups** dropped by bears: Health Pack, Shield, Rapid Fire and Coin Magnet.
- **Global leaderboard** for each game mode.
- **Settings** for music, effects, look sensitivity, graphics quality and the Commander voice.
- **Desktop, mobile and gamepad support**, installable as a web app.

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

- **Three.js** for 3D rendering, embedded in `index.html`
- **Vanilla HTML / CSS / JavaScript**, with no framework and no bundler
- **Web Audio API** for sound effects and wind, plus an embedded music track
- **Service worker + web manifest** for install-to-home-screen support
- **Vercel Functions + Neon Postgres** for the shared leaderboard and score storage
- **Node.js** to build the static `dist/` folder
- **Vercel** for static hosting

## 🚀 Run locally

Requires Node.js 22 or newer.

```bash
# Install dependencies and build the static site into dist/
npm install
node build.js

# Copy `.env.example` to `.env.local` and add your Neon pooled connection string.
# Then run the app and API locally with the Vercel CLI:
npx vercel dev
```

Open the local address it prints. The leaderboard needs a Neon database configured in `.env.local`.

## ☁️ Deploy to Vercel

1. Import the repository into Vercel. The static game is built from `dist/`, and the `/api/leaderboard` function is deployed from `api/leaderboard.js`.
2. Add the Neon pooled connection string as the `DATABASE_URL` Vercel environment variable. The API creates its leaderboard tables and index on first use. The board returns a setup message until this variable is configured.
3. Set `SITE_URL=https://lofifrost.fun` for share previews, then deploy. Add both `lofifrost.fun` and `lofifrost.vercel.app` to the Vercel project domains.
4. Check the preview by pasting your link into [opengraph.xyz](https://www.opengraph.xyz) or the X / Telegram composer. X caches cards, so a changed image can take a while to refresh.

## 📁 Project structure

```
.
├── index.html                  # the game: engine, world, bears, HUD, audio
├── frost-menu.js / .css        # main menu
├── art/                        # in-game billboard art
├── docs/screenshots/           # images used in this README
├── api/leaderboard.js          # wallet-authenticated leaderboard API
├── build.js                    # builds dist/ and fills in the share-preview URL
├── package.json                # build command and Sui signature verifier
├── vercel.json                 # Vercel build + cache headers
├── sw.js                       # service worker
├── manifest.webmanifest        # home-screen install config
├── voice/                      # Commander voice clips (mp3)
├── VOICE_SCRIPT.md             # shipped Commander clips and when they play
├── og-image.jpg                # share-preview image
├── .env.example                # Neon database and share URL configuration
└── icon-*.png, apple-touch-icon.png
```

The Commander uses the recorded clips listed in `VOICE_SCRIPT.md`; the game remains playable if audio files are unavailable.

Leaderboard entries are grouped by game mode. A wallet signature confirms the profile and submitted score, but the server does not replay or independently verify the game run.

## 📬 Contact

Built by **supremeesol**, a freelance frontend and Web3 developer in the Solana and Sui ecosystems. Open to work on game and dApp frontends, Telegram bots, dashboards and interactive web experiences.

[X / Twitter](https://x.com/supremeesol) · [Telegram](https://t.me/supremeesol) · [Email](mailto:supremeesol5@gmail.com)

## ⚖️ Credits & disclaimer

Lofi the Yeti and the Sui name and logo belong to their respective owners. This is a community fan project made for the CLAY Hackathon III and is not officially affiliated with or endorsed by Sui or the Lofi team.
