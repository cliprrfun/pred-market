import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Markets from './components/Markets'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'
import { DemoBanner } from './components/Trading'

export default function App() {
  return (
    <div className="relative min-h-screen grain">
      <Background />
      <Navbar />
      <DemoBanner />
      <main className="relative z-10">
        <Hero />
        <Ticker />
        <Markets />
        <HowItWorks />
        <Footer />
      </main>
    </div>
  )
}
