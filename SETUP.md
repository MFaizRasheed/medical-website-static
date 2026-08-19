# MediCarePlus (static build) — run it from scratch

Everything needed to open this site on a machine with **nothing installed**.

This folder is plain HTML, CSS and JavaScript. There is **no build step, no
compiling, no `npm install`, no dependencies**. The fastest path needs zero
software beyond a web browser.

---

## Table of contents

1. [Option 0 — No installation at all (30 seconds)](#option-0--no-installation-at-all-30-seconds)
2. [Why you might still want a local server](#why-you-might-still-want-a-local-server)
3. [Option 1 — Node.js + npx (recommended)](#option-1--nodejs--npx-recommended)
4. [Option 2 — Python](#option-2--python)
5. [Option 3 — VS Code Live Server (no terminal)](#option-3--vs-code-live-server-no-terminal)
6. [Option 4 — PHP, Ruby, Go (if you already have them)](#option-4--php-ruby-go-if-you-already-have-them)
7. [Verify the site works](#verify-the-site-works)
8. [Troubleshooting](#troubleshooting)
9. [Publishing it online (free)](#publishing-it-online-free)
10. [Appendix — running the original React version instead](#appendix--running-the-original-react-version-instead)

---

## Option 0 — No installation at all (30 seconds)

1. Open the `static` folder in File Explorer / Finder.
2. Double-click **`index.html`**.

The browser opens the site. Navigation, product search, category filters, the
cart, promo codes and the checkout modal all work, because the cart is stored in
the browser's `localStorage`.

**This works.** Use it if you just want to look at the site.

---

## Why you might still want a local server

Opening the file directly uses the `file://` protocol. Everything in this project
works over `file://`, but a real `http://` server is closer to production and
avoids browser quirks:

| | `file://` (double-click) | `http://` (local server) |
|---|---|---|
| Pages, CSS, JS | works | works |
| Cart / localStorage | works | works |
| Clean URLs, correct MIME types | approximate | exact |
| Matches how it behaves when hosted | no | yes |
| Future additions (`fetch`, JS modules) | blocked by CORS | works |

If you plan to change or extend the code, use a server. Pick one option below.

---

## Option 1 — Node.js + npx (recommended)

`npx` is **not a separate program**. It ships inside Node.js. Installing Node.js
gives you `node`, `npm` and `npx` together. So "npx is not installed" always
means "Node.js is not installed".

### Step 1.1 — Check what you already have

Open a terminal:

- **Windows:** press `Win`, type `powershell`, press Enter
- **macOS:** press `Cmd + Space`, type `terminal`, press Enter
- **Linux:** `Ctrl + Alt + T`

Run:

```bash
node --version
npm --version
npx --version
```

- All three print a version (for example `v22.11.0`, `10.9.0`, `10.9.0`) →
  Node is installed, **skip to Step 1.3**.
- Any of them says `command not found` / `is not recognized as the name of a
  cmdlet` → install Node.js in Step 1.2.

### Step 1.2 — Install Node.js

Node **20 LTS or newer** is recommended. Choose the method for your OS.

#### Windows — installer (easiest)

1. Go to <https://nodejs.org/en/download>
2. Download the **Windows Installer (.msi), LTS, 64-bit**.
3. Run the `.msi`. Accept the licence, keep every default, click **Next** until
   **Install**. Leave "Automatically install the necessary tools" **unchecked** —
   this project does not need build tools.
4. **Close every open terminal window and open a new one.** The `PATH` is only
   refreshed in new terminals — this is the single most common reason people
   think the install failed.
5. Verify:

```powershell
node --version
npm --version
npx --version
```

#### Windows — winget (built into Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

Then close and reopen the terminal and verify with `node --version`.

#### Windows — Chocolatey

If you already use Chocolatey, in an **Administrator** PowerShell:

```powershell
choco install nodejs-lts -y
```

#### macOS — installer

1. Go to <https://nodejs.org/en/download>
2. Download the **macOS Installer (.pkg), LTS**, matching your chip
   (Apple Silicon = ARM64, Intel = x64).
3. Run it, keep defaults.
4. Open a new Terminal, verify with `node --version`.

#### macOS — Homebrew

```bash
# install Homebrew first, only if you do not have it:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

brew install node
```

#### Linux — Debian / Ubuntu

```bash
sudo apt update
sudo apt install -y nodejs npm
```

If that gives an old version, use NodeSource for the current LTS:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

#### Linux — Fedora / RHEL

```bash
sudo dnf install -y nodejs npm
```

#### Linux — Arch

```bash
sudo pacman -S nodejs npm
```

#### Any OS — nvm (manage multiple Node versions)

```bash
# macOS / Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# close and reopen the terminal, then:
nvm install --lts
nvm use --lts
```

On Windows use **nvm-windows** instead: <https://github.com/coreybutler/nvm-windows/releases>
— download `nvm-setup.exe`, run it, then in a **new** terminal:

```powershell
nvm install lts
nvm use lts
```

### Step 1.3 — Serve this folder

`cd` into the `static` folder, then run one command:

```bash
cd "E:\medico website\static"      # Windows — quotes matter, the path has a space
# cd "/path/to/medico website/static"   # macOS / Linux

npx serve .
```

The first run asks `Ok to proceed? (y)` — press `y` and Enter. npx downloads
`serve` into a cache; it is not permanently installed and nothing is added to
this project.

It prints something like:

```
   ┌───────────────────────────────────────────┐
   │   Serving!                                │
   │   Local:  http://localhost:3000           │
   └───────────────────────────────────────────┘
```

Open that URL in your browser. Press `Ctrl + C` in the terminal to stop.

**Alternative one-liners** (all equivalent, use whichever downloads fastest):

```bash
npx serve .                        # port 3000
npx serve . -l 8080                # pick a port
npx http-server . -p 8080 -c-1     # -c-1 disables caching while editing
npx live-server .                  # auto-reloads the browser on every save
```

**Install one permanently** if you serve folders often:

```bash
npm install -g serve
serve .            # now available as a normal command
```

### If you are behind a corporate proxy

npx has to reach the npm registry. Configure it once:

```bash
npm config set proxy http://user:password@proxyhost:port
npm config set https-proxy http://user:password@proxyhost:port
```

If the registry is blocked entirely, use **Option 0**, **Option 2** or
**Option 3** — none of them need network access.

---

## Option 2 — Python

Python includes a static file server in its standard library. No downloads, no
registry, works offline.

### Step 2.1 — Check

```bash
python --version
```

If that fails, try `python3 --version` (macOS/Linux) or `py --version` (Windows).

### Step 2.2 — Install Python if missing

- **Windows:** <https://www.python.org/downloads/> → download the installer →
  **tick "Add python.exe to PATH"** on the first screen → *Install Now*.
  Or: `winget install Python.Python.3.12`
- **macOS:** `brew install python` (or the installer from python.org)
- **Debian/Ubuntu:** `sudo apt install -y python3`
- **Fedora:** `sudo dnf install -y python3`

Close and reopen the terminal afterwards.

### Step 2.3 — Serve

```bash
cd "E:\medico website\static"

python -m http.server 8000
# macOS / Linux, if `python` is not found:
python3 -m http.server 8000
```

Open <http://localhost:8000>. Stop with `Ctrl + C`.

---

## Option 3 — VS Code Live Server (no terminal)

Best if you want to edit the code and see changes instantly.

1. Install **Visual Studio Code**: <https://code.visualstudio.com/download>
   (or `winget install Microsoft.VisualStudioCode`, or `brew install --cask visual-studio-code`)
2. Open VS Code → **File → Open Folder…** → select the `static` folder.
3. Click the **Extensions** icon in the left bar (or `Ctrl + Shift + X`).
4. Search for **Live Server** by *Ritwick Dey* → **Install**.
5. Right-click `index.html` in the file list → **Open with Live Server**.

The browser opens on `http://127.0.0.1:5500` and reloads automatically every time
you save a file.

---

## Option 4 — PHP, Ruby, Go (if you already have them)

```bash
cd "E:\medico website\static"

php -S localhost:8000              # PHP 5.4+
ruby -run -e httpd . -p 8000       # Ruby
```

Go (one-time, writes a tiny helper outside this project):

```bash
go run github.com/rhysd/serve@latest -p 8000
```

---

## Verify the site works

With the site open in a browser, walk through this checklist:

| # | Action | Expected |
|---|---|---|
| 1 | Load the home page | Purple→pink→teal hero, floating medical icons, 4 featured product cards |
| 2 | Click **Shop Now** | Products page, 12 cards, "Showing 12 of 12 products" |
| 3 | Type `vitamin` in the search box | Grid narrows to 2 cards, counter updates |
| 4 | Type `zzzz` | "No products found" card with a **Reset Filters** button |
| 5 | Click **Reset Filters** | All 12 return |
| 6 | Click the **Allergy** pill | 3 cards; the URL becomes `products.html?category=Allergy` |
| 7 | Click **Add to Cart** on any card | Button flips to "Added!"; a red badge appears on the Cart button |
| 8 | Reload the page | The badge is still there (cart is saved in localStorage) |
| 9 | Open **Cart** | Line items, quantity `+`/`−`, remove, subtotal, 8.5% tax, total |
| 10 | Enter promo `MEDICARE10` → **Apply Code** | Teal discount row appears, total drops 10% |
| 11 | Enter promo `WRONGCODE` | Red "is not a valid promo code" message |
| 12 | Click **Secure Checkout** → **Done** | Confirmation modal, then the empty-cart screen |
| 13 | Open **Contact**, submit the empty form | Three red validation messages |
| 14 | Fill it in properly and submit | Teal "Thanks! Your message has been received" banner |
| 15 | Narrow the window below 768px | Nav collapses to a hamburger button that opens a menu |

Valid promo codes: `MEDICARE10` (10%), `HEALTH20` (20%), `FREESHIP` (5%).

To see JavaScript errors, press `F12` → **Console** tab. A clean run shows no red
errors. Product photos come from Unsplash; with no internet they fall back to a
teal→pink gradient placeholder, which is expected, not a bug.

---

## Troubleshooting

**`npx : The term 'npx' is not recognized...` (Windows)**
Node.js is not installed, or the terminal is older than the install. Close every
terminal, open a new one, run `node --version`. Still failing → reinstall Node
from Step 1.2 and reboot.

**`node: command not found` right after installing (macOS/Linux)**
The shell has not picked up the new `PATH`. Run `source ~/.bashrc` (or
`source ~/.zshrc`), or just close and reopen the terminal.

**`EADDRINUSE` / "port already in use"**
Something else holds that port. Use another one:
`npx serve . -l 8080` or `python -m http.server 8081`.

**`cd` fails on the path**
The folder name contains a space, so it must be quoted:
`cd "E:\medico website\static"`.

**`EACCES` permission errors from `npm install -g` (macOS/Linux)**
Do not use `sudo npm`. Install Node through `nvm` instead (Step 1.2), which
avoids system directories entirely.

**Page loads but is unstyled / plain text**
`css/styles.css` was not found. Confirm you started the server *inside* the
`static` folder and that `static/css/styles.css` exists.

**Nav bar and footer are missing**
JavaScript is disabled or blocked. They are rendered by `js/app.js`. Enable
JavaScript, and check the Console (`F12`) for errors.

**Cart badge never updates**
Private/incognito mode with storage blocked. The cart still works within the
page, but nothing persists across reloads.

**Windows blocks a downloaded `.msi` / `.exe`**
Right-click the file → **Properties** → tick **Unblock** → **OK**, then run it.

---

## Publishing it online (free)

Because there is no build step, any static host works — upload the `static`
folder as-is.

**Netlify Drop** — <https://app.netlify.com/drop> → drag the `static` folder onto
the page → you get a live URL. No account needed to try it.

**GitHub Pages**

```bash
cd "E:\medico website"
git add static
git commit -m "Add static build"
git push
```

Then in the repo: **Settings → Pages → Source: Deploy from a branch → Branch:
`main`, Folder: `/static`** → Save.

**Vercel**

```bash
npx vercel --cwd static
```

**Cloudflare Pages** — dashboard → *Create a project* → *Direct Upload* → drop
the `static` folder. Build command: leave empty. Output directory: `/`.

---

## Appendix — running the original React version instead

The React + Vite + Tailwind source still lives in the parent folder (`../src`).
That one **does** require Node.js and a dependency install:

```bash
cd "E:\medico website"

npm install      # downloads react, vite, tailwind — needs internet, ~1-2 min
npm run dev      # dev server, usually http://localhost:5173
npm run build    # production bundle into dist/
npm run preview  # serve the built dist/ folder
```

The `static` folder is a standalone conversion of that app. The two are
independent — neither needs the other to run.
