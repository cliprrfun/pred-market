import { useEffect, useState } from 'react'
import { TrendingUp, Clock, Users, Flame } from 'lucide-react'
import * as api from '../lib/api'
import { TradeModal } from './Trading'

const CATEGORIES = ['All', 'Music', 'TikTok', 'Fashion', 'Festivals', 'Memes', 'TV/Film']

function Bar({ yes }) {
  return (
    <div className="relative h-2 w-full rounded-full bg-white/5 overflow-hidden">
      <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-mint-400 to-mint-300"
           style={{ width: `${yes * 100}%` }} />
      <div className="absolute inset-y-0 right-0 rounded-full bg-gradient-to-l from-grape-500 to-grape-400"
           style={{ width: `${(1 - yes) * 100}%` }} />
    </div>
  )
}

function timeLeft(closesAt) {
  const ms = new Date(closesAt) - new Date()
  if (ms < 0) return 'Closed'
  const d = Math.floor(ms / 86400000)
  const h = Math.floor((ms % 86400000) / 3600000)
  if (d > 0) return `${d}d ${h}h`
  const m = Math.floor((ms % 3600000) / 60000)
  return `${h}h ${m}m`
}

export default function Markets() {
  const [cat, setCat] = useState('All')
  const [markets, setMarkets] = useState([])
  const [loading, setLoading] = useState(true)
  const [tradeTarget, setTradeTarget] = useState(null)

  const load = () => {
    setLoading(true)
    api.listMarkets({ category: cat })
      .then(setMarkets)
      .catch(e => console.error(e))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [cat])

  return (
    <section id="markets" className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-mint-400 mb-3">/ Live markets</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
              Trade the tremor,<br />
              <span className="text-gradient">before the quake.</span>
            </h2>
          </div>
          <p className="text-white/60 md:max-w-sm">
            Each market is a bet on an early signal — settled on-chain when the outcome becomes undeniable.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      cat === c
                        ? 'bg-white text-ink-950 border-white'
                        : 'border-white/10 text-white/70 hover:border-mint-400/50 hover:text-white'
                    }`}>
              {c}
            </button>
          ))}
        </div>

        {loading && <div className="text-white/50 text-sm">Loading markets…</div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {markets.map(m => (
            <article key={m.id} className="glass glass-hover rounded-2xl p-5 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2">
                  <div className="h-9 w-9 grid place-items-center rounded-lg bg-white/5 border border-white/5 text-lg">
                    {m.emoji}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">{m.category}</span>
                </div>
                {m.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-grape-400">
                    <Flame className="h-3 w-3" /> Hot
                  </span>
                )}
              </div>
              <h3 className="text-white font-semibold leading-snug text-base md:text-[17px] min-h-[3.5rem]">
                {m.question}
              </h3>
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-mint-400">YES {Math.round(m.yesPrice * 100)}¢</span>
                  <span className="text-grape-400">NO {Math.round(m.noPrice * 100)}¢</span>
                </div>
                <Bar yes={m.yesPrice} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={() => setTradeTarget({ market: m, side: 'YES' })}
                        className="h-10 rounded-xl text-sm font-semibold bg-mint-400/10 border border-mint-400/30 text-mint-300 hover:bg-mint-400/20 transition-all">
                  Buy YES
                </button>
                <button onClick={() => setTradeTarget({ market: m, side: 'NO' })}
                        className="h-10 rounded-xl text-sm font-semibold bg-grape-500/10 border border-grape-500/30 text-grape-400 hover:bg-grape-500/20 transition-all">
                  Buy NO
                </button>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/50 font-mono">
                <span className="inline-flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> ${Math.round(m.volume).toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3 w-3" /> {m.traderCount}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {timeLeft(m.closesAt)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <TradeModal
        open={!!tradeTarget}
        market={tradeTarget?.market}
        side={tradeTarget?.side}
        onClose={() => setTradeTarget(null)}
        onSuccess={load}
      />
    </section>
  )
}
