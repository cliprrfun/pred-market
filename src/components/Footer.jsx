import { Github, Coins } from 'lucide-react'
import Logo from './Logo'

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="relative mt-16 md:mt-24 px-4 sm:px-6 lg:px-8 pb-10">
      <div className="mx-auto max-w-7xl">
        {/* CTA panel */}
        <div className="glass rounded-3xl p-8 md:p-14 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, rgba(34,211,168,0.2), transparent 55%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.25), transparent 55%)',
            }}
          />
          <div className="relative">
            <h3 className="font-display text-3xl md:text-5xl font-bold leading-tight">
              <span className="text-white">Feel the tremor? </span>
              <span className="text-gradient">Take a side.</span>
            </h3>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Join the traders spotting culture's first moves — long before the charts catch up.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#markets"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full font-semibold text-ink-950 bg-gradient-to-r from-mint-400 to-grape-500 text-sm"
              >
                Explore Markets
              </a>
              <a
                href="https://gmgn.ai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full font-semibold text-white/90 btn-glow text-sm"
              >
                <Coins className="h-4 w-4 text-mint-400" />
                Buy $CLIPRR
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/50">
          <div className="flex items-center gap-2.5">
            <Logo size={28} />
            <span className="font-display font-bold text-white/80">Cliprr</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">prediction markets for culture</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://x.com/cliprrfun"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 grid place-items-center rounded-full border border-white/10 hover:border-mint-400/50 hover:text-white transition-all"
              aria-label="X"
            >
              <XIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/cliprrfun"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 grid place-items-center rounded-full border border-white/10 hover:border-mint-400/50 hover:text-white transition-all"
              aria-label="GitHub"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://gmgn.ai"
              target="_blank"
              rel="noreferrer"
              className="h-9 px-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 hover:border-mint-400/50 hover:text-white transition-all text-xs"
            >
              <Coins className="h-3 w-3 text-mint-400" />
              Buy Coin
            </a>
          </div>

          <div className="font-mono text-xs">© 2026 Cliprr · All rights reserved</div>
        </div>
      </div>
    </footer>
  )
}
