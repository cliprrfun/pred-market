import { useState, useEffect } from 'react'
import { Menu, X, Github, Coins, Briefcase } from 'lucide-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import Logo from './Logo'
import { BalanceChip, PortfolioDrawer } from './Trading'

// X (twitter) icon
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [portfolioOpen, setPortfolioOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const nav = [
    { label: 'Markets', href: '#markets' },
    { label: 'How it works', href: '#how' },
    { label: 'Docs', href: '#docs' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-ink-950/70 border-b border-white/5' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo + wordmark */}
          <a href="#" className="flex items-center gap-2.5 group">
            <Logo size={36} />
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
              Cliprr
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
              >
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-mint-400 to-grape-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5">
              <a
                href="https://x.com/cliprrfun"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="h-10 w-10 grid place-items-center rounded-full border border-white/10 text-white/70 hover:text-white hover:border-mint-400/50 transition-all"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/cliprrfun"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="h-10 w-10 grid place-items-center rounded-full border border-white/10 text-white/70 hover:text-white hover:border-mint-400/50 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>

            <a
              href="https://gmgn.ai"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-sm font-semibold text-white/90 border border-white/10 hover:border-mint-400/60 hover:text-white transition-all"
            >
              <Coins className="h-4 w-4 text-mint-400" />
              Buy Coin
            </a>

            <BalanceChip onOpen={() => setPortfolioOpen(true)} />

            <button
              onClick={() => setPortfolioOpen(true)}
              aria-label="Portfolio"
              className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 hover:text-white hover:border-mint-400/50 transition-all"
            >
              <Briefcase className="h-4 w-4" />
            </button>

            <div className="hidden sm:block">
              <WalletMultiButton />
            </div>

            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="md:hidden h-10 w-10 grid place-items-center rounded-full border border-white/10 text-white/80"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[520px]' : 'max-h-0'
        }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-3 bg-ink-950/90 backdrop-blur-xl border-b border-white/5">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-medium text-white/80 hover:text-white"
            >
              {n.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <a
              href="https://x.com/cliprrfun"
              target="_blank"
              rel="noreferrer"
              className="flex-1 h-11 grid place-items-center rounded-full border border-white/10 text-white/80"
            >
              <XIcon className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/cliprrfun"
              target="_blank"
              rel="noreferrer"
              className="flex-1 h-11 grid place-items-center rounded-full border border-white/10 text-white/80"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://gmgn.ai"
              target="_blank"
              rel="noreferrer"
              className="flex-1 h-11 grid place-items-center rounded-full border border-white/10 text-white/80 text-sm font-semibold"
            >
              Buy Coin
            </a>
          </div>
          <div className="pt-2">
            <WalletMultiButton style={{ width: '100%', justifyContent: 'center' }} />
          </div>
          <button
            onClick={() => { setPortfolioOpen(true); setOpen(false) }}
            className="w-full h-11 rounded-full border border-white/10 text-white/80 text-sm font-medium inline-flex items-center justify-center gap-2"
          >
            <Briefcase className="h-4 w-4" />
            Portfolio
          </button>
        </div>
      </div>

      <PortfolioDrawer open={portfolioOpen} onClose={() => setPortfolioOpen(false)} />
    </header>
  )
}
