# Cliprr — Prediction markets for culture

> Culture moves in tremors before it becomes a quake. Trade the early signal, not the obvious outcome.

A web3 prediction-markets UI built with Vite + React + Tailwind, with Solana wallet connection via `@solana/wallet-adapter`.

## Quick start (local)

You need **Node.js 18+** installed. Get it from https://nodejs.org

Then in this folder, open a terminal (Windows: PowerShell, Mac: Terminal):

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
```

Output is in the `dist/` folder — this is what Vercel will deploy.

## Customize

- **Logo / favicon** → replace `public/logo.png`
- **Social links** → edit `src/components/Navbar.jsx` and `src/components/Footer.jsx`
- **Markets data** → edit the `markets` array in `src/components/Markets.jsx`
- **Ticker** → edit the `signals` array in `src/components/Ticker.jsx`
- **Colors** → edit `tailwind.config.js` (`mint` and `grape` palettes)

## Links

- X: https://x.com/cliprrfun
- GitHub: https://github.com/cliprrfun
- Buy $CLIPRR: https://gmgn.ai

## Deployment

See `DEPLOY.md` for step-by-step GitHub Desktop + Vercel instructions (no terminal required).
