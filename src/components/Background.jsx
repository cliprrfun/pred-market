import { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let t = 0

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio
      canvas.height = window.innerHeight * window.devicePixelRatio
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
    }
    resize()
    window.addEventListener('resize', resize)

    // Particle "signal" network
    const count = Math.min(40, Math.floor(window.innerWidth / 40))
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.3 * window.devicePixelRatio,
      r: (Math.random() * 1.2 + 0.4) * window.devicePixelRatio,
    }))

    const loop = () => {
      t += 0.01
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Tremor wave - a subtle sine line near bottom
      ctx.lineWidth = 1.2 * window.devicePixelRatio
      ctx.strokeStyle = 'rgba(111, 244, 209, 0.18)'
      ctx.beginPath()
      const yBase = canvas.height * 0.88
      for (let x = 0; x < canvas.width; x += 4) {
        const amp = 12 * window.devicePixelRatio * (Math.sin(t + x * 0.003) * 0.5 + 0.6)
        const y = yBase + Math.sin(x * 0.01 + t * 2) * amp
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      // Particles + connecting lines
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.fillStyle = 'rgba(184, 121, 255, 0.55)'
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          const max = 140 * window.devicePixelRatio
          if (d < max) {
            ctx.strokeStyle = `rgba(67, 245, 195, ${0.14 * (1 - d / max)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <div className="fixed inset-0 -z-20 bg-ink-950" />
      <div className="fixed inset-0 -z-10 dot-grid opacity-60" />
      {/* Gradient orbs */}
      <div
        aria-hidden
        className="pointer-events-none fixed -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[120px] opacity-50 animate-float-slow -z-10"
        style={{ background: 'radial-gradient(circle, #22D3A8 0%, transparent 70%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed top-1/3 -right-40 h-[560px] w-[560px] rounded-full blur-[140px] opacity-40 animate-float-slower -z-10"
        style={{ background: 'radial-gradient(circle, #A855F7 0%, transparent 70%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-0 left-1/3 h-[420px] w-[420px] rounded-full blur-[120px] opacity-30 animate-float-slow -z-10"
        style={{ background: 'radial-gradient(circle, #6FF4D1 0%, transparent 70%)' }}
      />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10 opacity-80" />
    </>
  )
}
