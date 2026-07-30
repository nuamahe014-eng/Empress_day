# Just For You ❤️

A personal, romantic, interactive website — built as a surprise, and as a small portfolio piece showing off HTML, CSS, and vanilla JavaScript skills.

---

## 1. Folder structure

```
girlfriend-day/
│
├── index.html        → structure of the whole site
├── style.css          → all styling (colors, layout, animations)
├── script.js           → all functionality (config lives at the top)
├── README.md          → this file
│
└── assets/
    ├── photos/
    │   ├── photo1.jpg  → memories gallery images (add your own)
    │   ├── photo2.jpg
    │   ├── photo3.jpg
    │   └── photo4.jpg
    │
    └── music/
        └── song.mp3    → the song for the music player (add your own)
```

If `photos/*.jpg` or `music/song.mp3` don't exist yet, the site doesn't break —
the gallery shows a soft placeholder icon instead of a broken image, and the
music section shows a friendly note instead of a broken player.

---

## 2. Personalization

Almost everything you'd want to change lives in **one place**:
the top of `script.js`, in the block marked:

```js
/* ============================================================
   1. PERSONALIZATION SETTINGS — edit everything in this block
   ============================================================ */
```

Here's what each part controls:

| Variable | What it changes |
|---|---|
| `herName`, `myName` | Used in the welcome greeting and final message |
| `herLocation`, `myLocation` | Shown in the "Different Places, Same Connection" section |
| `mainMessage`, `extraMessage` | The typewriter line and the "Read More" text |
| `specialQualities` | The 5 cards in "Why You're Special" — edit icon, title, text, or add/remove entries |
| `photos` | Gallery images and captions — point `src` at your own files in `assets/photos/` |
| `timelineEvents` | The "Our Little Story" timeline — edit date, title, text, or add more entries |
| `surpriseMessage` | The hidden message revealed by the "Don't Click This" button |
| `songTitle` | The title shown above the music player |
| `finalMessage` | The message inside the final modal |
| `chatbotResponses` | The mini chatbot's keyword → reply pairs |
| `chatbotFallback` | What the chatbot says when it doesn't recognize a message |

**Colors and fonts** live at the top of `style.css`, inside the `:root { ... }`
block — change `--primary`, `--secondary`, `--bg-deep`, etc. to shift the palette.

### Adding your own photos
Save 4 (or more — just add entries to the `photos` array) images into
`assets/photos/`, named to match what's in `script.js`, e.g. `photo1.jpg`.
Any common web image format works (`.jpg`, `.png`, `.webp`).

### Adding your own song
Save an MP3 as `assets/music/song.mp3`. The player will pick it up automatically —
no code changes needed beyond `songTitle` if you want to rename it.

---

## 3. Running it locally in VS Code

1. Open the `girlfriend-day` folder in VS Code (`File → Open Folder…`).
2. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel if you don't have it.
3. Right-click `index.html` in the file explorer and choose **"Open with Live Server"**.
4. Your browser opens automatically at something like `http://127.0.0.1:5500` — the page reloads live as you edit files.

No build step, no `npm install` — it's plain HTML/CSS/JS.

---

## 4. Testing on your Android phone while developing

1. Make sure your phone and laptop are on the **same Wi-Fi network**.
2. With Live Server running, find your laptop's local IP address:
   - Windows: open Command Prompt, run `ipconfig`, look for `IPv4 Address`.
   - Mac: `System Settings → Wi-Fi → Details`, or run `ifconfig` in Terminal.
3. On your phone's browser, go to `http://YOUR_LAPTOP_IP:5500` (e.g. `http://192.168.1.42:5500`).
4. Keep editing in VS Code — refresh your phone's browser to see changes (Live Server auto-reloads most of the time).

If it doesn't connect, check that your laptop's firewall isn't blocking incoming connections on that port.

---

## 5. Uploading to GitHub

From inside the `girlfriend-day` folder, in a terminal:

```bash
git init
git add .
git commit -m "Initial commit: Just For You website"
```

Then create a new repository on GitHub (via the website, "New repository", no README/license needed since you already have files), and:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 6. Deploying for free

The easiest beginner-friendly option is **GitHub Pages**, since your code is already on GitHub:

1. Go to your repository on GitHub.
2. Click **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`.
4. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
5. Wait a minute or two — GitHub will give you a live link like:
   `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

Send that link to her — that's the whole surprise. 💌

**Alternative:** drag-and-drop the `girlfriend-day` folder onto
[Netlify Drop](https://app.netlify.com/drop) for an instant live link, no
Git required.

---

## 7. How it all fits together

- **`index.html`** is just structure — every section has an `id` (like `#message`, `#memories`) that both the navigation links and `script.js` use to find it.
- **`style.css`** handles all appearance: CSS variables at the top control the color palette and are reused everywhere, so changing one variable reflects across the whole site.
- **`script.js`** handles behavior: it renders dynamic content (cards, gallery, timeline) from the config arrays, wires up every button/interaction, and runs small animation loops (floating hearts, typewriter, scroll reveals) using `requestAnimationFrame` and `IntersectionObserver` — nothing here needs a framework.

Everything respects `prefers-reduced-motion`, so if a visitor's device is set
to reduce motion, animations are minimized automatically.

---

Made with ❤️ and a little too much CSS.
