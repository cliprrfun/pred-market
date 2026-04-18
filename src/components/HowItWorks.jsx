import { Radar, Scale, Wallet } from 'lucide-react'

const steps = [
  {
    n: '01',
    icon: Radar,
    title: 'Spot a signal',
    body: 'Browse markets on songs, drops, memes, festivals, shows — the tremors before a trend snaps.',
  },
  {
    n: '02',
    icon: Scale,
    title: 'Take a side',
    body: 'Buy YES or NO shares. Prices move with crowd belief; every share pays $1 if correct.',
  },
  {
    n: '03',
    icon: Wallet,
    title: 'Settle on-chain',
    body: 'Markets resolve with verifiable data. Winners withdraw directly to their Solana wallet.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-mint-400 mb-3">
            / How it works
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-white">Three steps from </span>
            <span className="text-gradient">tremor to payout.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.n}
                className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden group"
              >
                <div
                  className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-70"
                  style={{
                    background:
                      i === 0
                        ? 'radial-gradient(circle, #22D3A8, transparent 70%)'
                        : i === 1
                        ? 'radial-gradient(circle, #6FF4D1, transparent 70%)'
                        : 'radial-gradient(circle, #A855F7, transparent 70%)',
                  }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display text-sm font-bold text-white/40">{s.n}</span>
                    <div className="h-11 w-11 rounded-xl grid place-items-center bg-white/5 border border-white/10">
                      <Icon className="h-5 w-5 text-mint-300" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-white/60 leading-relaxed text-sm md:text-base">{s.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
