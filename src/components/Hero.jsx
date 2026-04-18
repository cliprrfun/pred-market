import { ArrowUpRight, Activity } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-28 md:pt-40 pb-16 md:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Signal badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-[0.18em]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-mint-400"></span>
            </span>
            <span className="text-white/80">Signal live · Solana</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-display text-center font-bold leading-[0.95] tracking-tight text-[44px] sm:text-6xl md:text-7xl lg:text-[96px]">
          <span className="block text-white">Prediction markets</span>
          <span className="block text-gradient">for culture.</span>
        </h1>

        {/* Sub */}
        <p className="mt-7 mx-auto max-w-2xl text-center text-white/70 text-base sm:text-lg md:text-xl leading-relaxed">
          Culture moves in tremors before it becomes a quake. Cliprr lets you trade
          the <span className="text-mint-300 font-medium">early signal</span> — a sound before the #1 hit,
          a buzz before the breakout — not the obvious outcome.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href="#markets"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full font-semibold text-ink-950 bg-gradient-to-r from-mint-400 to-grape-500 hover:shadow-[0_0_40px_-6px_rgba(168,85,247,0.8)] transition-all text-sm"
          >
            Explore Markets
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#how"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full font-semibold text-white/90 btn-glow hover:text-white transition-all text-sm"
          >
            <Activity className="h-4 w-4 text-mint-400" />
            How it works
          </a>
        </div>

        {/* Stats strip */}
        <div className="mt-16 md:mt-20 grid grid-cols-3 gap-2 md:gap-6 max-w-3xl mx-auto">
          {[
            { k: 'Total Volume', v: '$4.82M', delta: '+12.3%' },
            { k: 'Live Markets', v: '147', delta: '+8 today' },
            { k: 'Traders', v: '21.4K', delta: '+3.1%' },
          ].map((s) => (
            <div key={s.k} className="glass rounded-2xl p-4 md:p-5 text-center">
              <div className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/50">
                {s.k}
              </div>
              <div className="mt-1 font-display text-xl md:text-3xl font-bold text-white">{s.v}</div>
              <div className="text-[10px] md:text-xs font-mono text-mint-400">{s.delta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
