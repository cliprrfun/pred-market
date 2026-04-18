import { useState, useEffect } from 'react'
import { Sparkles, X, TrendingUp, TrendingDown, Droplet, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import * as api from '../lib/api'

export function DemoBanner() {
  const { user, mode } = useAuth()
  const [dismissed, setDismissed] = useState(false)
  if (!user || mode !== 'demo' || dismissed) return null

  return (
    <div className="fixed top-16 md:top-20 left-0 right-0 z-40 px-3 md:px-6">
      <div className="max-w-7xl mx-auto glass rounded-full px-4 py-2 flex items-center gap-3 text-xs md:text-sm">
        <Sparkles className="h-4 w-4 text-mint-400 shrink-0" />
        <span className="text-white/80 flex-1 truncate">
          <span className="font-semibold text-white">Demo mode</span>
          <span className="hidden sm:inline"> · </span>
          <span className="hidden sm:inline">Trading with play USDC. Connect your wallet to go live.</span>
        </span>
        <button onClick={() => setDismissed(true)} className="text-white/50 hover:text-white">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export function BalanceChip({ onOpen }) {
  const { user, mode } = useAuth()
  if (!user) return null
  const bal = user.balance
  return (
    <button
      onClick={onOpen}
      className="hidden sm:inline-flex items-center gap-2 h-10 px-3 rounded-full border border-white/10 hover:border-mint-400/50 text-sm font-medium transition-all"
    >
      <span className="text-white/50 text-[10px] uppercase tracking-widest font-mono">
        {mode === 'demo' ? 'Play' : 'USDC'}
      </span>
      <span className="font-mono text-white">
        ${bal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
      </span>
    </button>
  )
}

export function TradeModal({ market, side, open, onClose, onSuccess }) {
  const { user, refresh } = useAuth()
  const [amount, setAmount] = useState(10)
  const [quote, setQuote] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(() => {
    if (!market || !side || !amount) { setQuote(null); return }
    let cancel = false
    api.quoteTrade({ marketId: market.id, side, amount: Number(amount) })
      .then(q => { if (!cancel) setQuote(q) })
      .catch(e => { if (!cancel) setErr(e.message) })
    return () => { cancel = true }
  }, [market, side, amount])

  if (!open || !market) return null
  const sideColor = side === 'YES' ? '#43F5C3' : '#A855F7'
  const maxBet = user?.balance || 0

  const submit = async () => {
    if (!user) return
    setBusy(true); setErr(null)
    try {
      await api.executeTrade({ marketId: market.id, side, amount: Number(amount) })
      await refresh()
      onSuccess?.()
      onClose()
    } catch (e) {
      setErr(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div onClick={e => e.stopPropagation()}
           className="w-full max-w-md rounded-3xl p-6 relative glass">
        <button onClick={onClose} className="absolute top-4 right-4 h-8 w-8 grid place-items-center rounded-full bg-white/5 text-white/60 hover:text-white">
          <X className="h-4 w-4" />
        </button>
        <div className="inline-flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-widest" style={{ color: sideColor }}>
          Buy {side}
        </div>
        <h3 className="font-display text-lg font-semibold leading-snug mb-4 pr-6">{market.question}</h3>

        <label className="block text-xs font-mono uppercase tracking-widest text-white/50 mb-2">
          Amount (USDC)
        </label>
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            min="1" max={maxBet} step="1"
            className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 pr-20 font-mono text-lg focus:outline-none focus:border-mint-400/50"
          />
          <button
            onClick={() => setAmount(Math.floor(maxBet))}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono uppercase tracking-widest text-mint-400 px-2 py-1 rounded bg-mint-400/10"
          >
            Max
          </button>
        </div>
        <div className="flex gap-2 mt-2">
          {[10, 25, 100, 500].map(v => (
            <button key={v} onClick={() => setAmount(v)}
                    className="flex-1 py-1.5 text-xs rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-white/70">
              ${v}
            </button>
          ))}
        </div>

        {quote && !err && (
          <div className="mt-5 space-y-2 p-4 rounded-xl bg-white/5 border border-white/5 font-mono text-sm">
            <Row label="Shares" value={quote.shares.toFixed(2)} />
            <Row label="Avg price" value={'$' + quote.effectivePrice.toFixed(4)} />
            <Row label="Max payout" value={'$' + quote.shares.toFixed(2)} color="#43F5C3" />
            <Row label="Price after" value={((side === 'YES' ? quote.priceAfter.yes : quote.priceAfter.no) * 100).toFixed(1) + '%'} />
          </div>
        )}

        {err && (
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-300">
            {err}
          </div>
        )}

        <button
          onClick={submit}
          disabled={busy || !quote || Number(amount) <= 0 || Number(amount) > maxBet}
          className="w-full mt-5 h-12 rounded-full font-semibold text-sm disabled:opacity-40 transition-all"
          style={{
            background: side === 'YES'
              ? 'linear-gradient(135deg,#43F5C3,#6FF4D1)'
              : 'linear-gradient(135deg,#A855F7,#B879FF)',
            color: '#07060F',
          }}
        >
          {busy ? 'Submitting…' : `Buy ${side} · $${Number(amount || 0).toFixed(2)}`}
        </button>
        <p className="mt-3 text-[11px] text-white/40 text-center">
          Balance after: <span className="font-mono">${(maxBet - Number(amount || 0)).toFixed(2)}</span>
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, color }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/50 text-xs uppercase tracking-widest">{label}</span>
      <span style={{ color: color || '#fff' }}>{value}</span>
    </div>
  )
}

export function PortfolioDrawer({ open, onClose }) {
  const { user, mode, refresh, signOut, fullDisconnect } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [faucetBusy, setFaucetBusy] = useState(false)

  useEffect(() => {
    if (!open) return
    setLoading(true)
    api.getPortfolio().then(setData).catch(() => {}).finally(() => setLoading(false))
  }, [open])

  if (!open) return null

  const claimFaucet = async () => {
    setFaucetBusy(true)
    try {
      await api.claimFaucet()
      await refresh()
      const p = await api.getPortfolio()
      setData(p)
    } catch (e) {
      alert(e.message)
    } finally {
      setFaucetBusy(false)
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] flex justify-end bg-black/60 backdrop-blur-sm">
      <div onClick={e => e.stopPropagation()}
           className="w-full max-w-md h-full overflow-y-auto bg-ink-900/95 backdrop-blur-xl border-l border-white/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-2xl font-bold">Your portfolio</h3>
          <button onClick={onClose} className="h-9 w-9 grid place-items-center rounded-full bg-white/5">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Identity */}
        <div className="glass rounded-2xl p-4 mb-4 flex items-center justify-between">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-white/50 mb-1">
              {mode === 'demo' ? 'Demo account' : 'Wallet'}
            </div>
            <div className="font-medium text-white">{user?.displayName}</div>
          </div>
          <button
            onClick={mode === 'demo' ? () => { if (confirm('Reset demo account?')) fullDisconnect() } : signOut}
            className="text-xs text-white/60 hover:text-white inline-flex items-center gap-1"
          >
            <LogOut className="h-3 w-3" />
            {mode === 'demo' ? 'Reset' : 'Sign out'}
          </button>
        </div>

        {/* Totals */}
        {data?.totals && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            <StatCard label="Balance" value={'$' + data.totals.balance.toFixed(2)} />
            <StatCard label="Open value" value={'$' + data.totals.openValue.toFixed(2)} />
            <StatCard label="Unrealized" value={fmtPnl(data.totals.unrealizedPnl)} pnl={data.totals.unrealizedPnl} />
            <StatCard label="Realized" value={fmtPnl(data.totals.realizedPnl)} pnl={data.totals.realizedPnl} />
          </div>
        )}

        {/* Faucet */}
        {mode === 'demo' && (
          <button
            onClick={claimFaucet}
            disabled={faucetBusy}
            className="w-full h-11 rounded-xl text-sm font-semibold mb-5 inline-flex items-center justify-center gap-2 bg-mint-400/10 border border-mint-400/30 text-mint-300 hover:bg-mint-400/20 disabled:opacity-40"
          >
            <Droplet className="h-4 w-4" />
            {faucetBusy ? 'Claiming…' : 'Claim $10,000 demo USDC'}
          </button>
        )}

        {/* Positions */}
        <div className="text-xs font-mono uppercase tracking-widest text-white/50 mb-3">Positions</div>
        {loading && <div className="text-white/50 text-sm">Loading…</div>}
        {!loading && data?.positions?.length === 0 && (
          <div className="glass rounded-2xl p-6 text-center text-white/50 text-sm">
            No positions yet. Find a market you believe in.
          </div>
        )}
        <div className="space-y-2">
          {data?.positions?.map(p => (
            <div key={p.marketId} className="glass rounded-2xl p-4">
              <div className="flex items-start gap-2 mb-3">
                <span className="text-lg">{p.emoji}</span>
                <div className="flex-1 text-sm font-medium leading-snug">{p.question}</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {p.yesShares > 0 && (
                  <div>
                    <div className="text-mint-400">YES</div>
                    <div className="text-white">{p.yesShares.toFixed(2)} shares</div>
                  </div>
                )}
                {p.noShares > 0 && (
                  <div>
                    <div className="text-grape-400">NO</div>
                    <div className="text-white">{p.noShares.toFixed(2)} shares</div>
                  </div>
                )}
                <div>
                  <div className="text-white/50">Invested</div>
                  <div>${p.invested.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-white/50">{p.resolution ? 'Payout' : 'Value'}</div>
                  <div style={{ color: p.unrealizedPnl >= 0 ? '#43F5C3' : '#ff6b9f' }}>
                    ${(p.resolution ? p.realizedPnl + p.invested : p.currentValue).toFixed(2)}
                  </div>
                </div>
              </div>
              {p.resolution && (
                <div className="mt-2 text-[10px] font-mono uppercase tracking-widest"
                     style={{ color: p.resolution === 'YES' ? '#43F5C3' : p.resolution === 'NO' ? '#A855F7' : '#888' }}>
                  Resolved {p.resolution} · P&L {fmtPnl(p.realizedPnl)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value, pnl }) {
  const color = pnl === undefined ? '#fff' : pnl > 0 ? '#43F5C3' : pnl < 0 ? '#ff6b9f' : '#fff'
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-[10px] font-mono uppercase tracking-widest text-white/50 mb-1">{label}</div>
      <div className="font-mono text-base font-semibold" style={{ color }}>{value}</div>
    </div>
  )
}

function fmtPnl(p) {
  const sign = p > 0 ? '+' : ''
  return `${sign}$${p.toFixed(2)}`
}
