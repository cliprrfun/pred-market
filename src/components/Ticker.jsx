import { useEffect, useState } from 'react'
import * as api from '../lib/api'

const FALLBACK = [
  { tag: 'SOUND', name: 'Supernova', yes: 0.68 },
  { tag: 'MEME', name: '#CoastalGrandma', yes: 0.42 },
  { tag: 'DROP', name: 'Mystery Capsule', yes: 0.77 },
  { tag: 'FEST', name: 'Coachella W2', yes: 0.31 },
]

export default function Ticker() {
  const [signals, setSignals] = useState(FALLBACK)

  useEffect(() => {
    api.getTickerSignals()
      .then(s => { if (s?.length) setSignals(s) })
      .catch(() => {})
  }, [])

  const doubled = [...signals, ...signals]
  return (
    <div className="relative border-y border-white/5 bg-ink-900/50 backdrop-blur">
      <div className="marquee-wrap overflow-hidden py-3">
        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {doubled.map((s, i) => {
            const pct = Math.round((s.yes ?? 0.5) * 100)
            const bullish = pct >= 50
            return (
              <div key={i} className="inline-flex items-center gap-3 text-sm">
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-mint-300 tracking-widest">
                  {s.tag}
                </span>
                <span className="text-white/90 font-medium">{s.name}</span>
                <span className={`font-mono text-xs ${bullish ? 'text-mint-400' : 'text-grape-400'}`}>
                  YES {pct}¢
                </span>
                <span className="text-white/20">•</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
