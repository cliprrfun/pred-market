# How to deploy Cliprr (no Git Bash needed)

We'll do two things:
1. Upload the code to GitHub (using the website OR GitHub Desktop — pick one)
2. Connect that GitHub repo to Vercel → it auto-deploys and gives you a live URL

Total time: ~10 minutes.

---

## Step 0 — One-time installs

You need:
- A **GitHub account** → https://github.com/signup (free)
- A **Vercel account** → https://vercel.com/signup (free) — sign up using your GitHub account, easier
- Optional: **GitHub Desktop** → https://desktop.github.com (easier than the website if you plan to update often)

You do NOT need: Git Bash, the terminal, or the `git` command line.

---

## Step 1 — Put the code on GitHub

Pick **Method A** (easiest) or **Method B** (nicer for future updates).

### Method A — Upload via the GitHub website (easiest, no installs)

1. Unzip the `cliprr.zip` I gave you somewhere you can find it (Desktop is fine).
2. Go to https://github.com/new
3. **Repository name:** `cliprr` (or whatever you want)
4. Set it to **Public** (required for Vercel's free tier to work without extra setup)
5. Leave everything else unchecked. Click **Create repository**.
6. On the next page, look for the line: *"uploading an existing file"* — click it.
   - Or go directly to: `https://github.com/YOUR_USERNAME/cliprr/upload/main`
7. Open the unzipped `cliprr` folder. **Select all files inside it** (not the folder itself — the files). Drag them onto the GitHub upload box.
   - ⚠️ **Important:** do NOT upload the `node_modules` folder if it exists. Delete it first. It's huge and not needed.
8. Scroll down, type a commit message like "initial upload", click **Commit changes**.
9. Done — your code is on GitHub. Skip to Step 2.

### Method B — Upload via GitHub Desktop (better for future edits)

1. Install GitHub Desktop: https://desktop.github.com
2. Open it and sign in with your GitHub account.
3. Unzip `cliprr.zip` somewhere (Desktop is fine). Make sure the `node_modules` folder is NOT inside — delete it if present.
4. In GitHub Desktop: **File → Add Local Repository** → pick your unzipped `cliprr` folder.
5. It'll say *"This directory does not appear to be a Git repository"* → click **create a repository** in that message.
6. Name: `cliprr`. Click **Create Repository**.
7. Top bar: click **Publish repository**. Uncheck "Keep this code private" if you want the free Vercel flow. Click **Publish Repository**.
8. Done — your code is on GitHub. To push future changes: edit files locally → GitHub Desktop shows them → write a summary → click **Commit to main** → click **Push origin**.

---

## Step 2 — Deploy to Vercel

1. Go to https://vercel.com/new
2. If asked, click **Continue with GitHub** and authorize Vercel to see your repos.
3. You'll see a list of your GitHub repos. Find `cliprr` → click **Import**.
4. On the configuration screen:
   - **Framework Preset:** Vercel usually auto-detects **Vite** — leave it.
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)
   - Don't touch anything else.
5. Click **Deploy**.
6. Wait ~60 seconds. You'll see confetti and a live URL like `cliprr-xyz.vercel.app`.

That URL is permanent (until you delete the project). Every time you push code to GitHub's `main` branch, Vercel redeploys automatically.

---

## Step 3 — Add a custom domain (optional)

1. Buy a domain anywhere (Namecheap, Porkbun, etc.) — e.g. `cliprr.fun`
2. In Vercel → your project → **Settings → Domains** → type your domain → **Add**.
3. Vercel shows you DNS records to paste into your domain registrar.
4. Wait a few minutes. Done.

---

## Common issues

**"Build failed: Cannot find module"** → You probably uploaded `node_modules`. In GitHub, delete that folder and the build will retry. It's already in `.gitignore` so it shouldn't happen again.

**"Module not found: buffer"** → The `vite.config.js` already handles this. If you edited it, make sure the `define: { 'process.env': {}, global: 'globalThis' }` block is still there.

**Wallet button looks unstyled** → You removed the wallet-adapter CSS import. Make sure `src/WalletContext.jsx` still has `import '@solana/wallet-adapter-react-ui/styles.css'`.

**Page is blank** → Open browser DevTools (F12) → Console tab → screenshot any red error and search it. 90% of Vite issues are one missing import.

---

## Updating the site later

- **Via the website:** open your repo on github.com → click any file → pencil icon → edit → commit. Vercel redeploys in ~30s.
- **Via GitHub Desktop:** edit files locally → Commit to main → Push origin. Vercel redeploys.

That's it. Welcome to Cliprr.
