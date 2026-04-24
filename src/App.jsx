import { useState, useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NextMatch from './components/NextMatch'
import PlayerOfTheMonth from './components/PlayerOfTheMonth'
import Squad from './components/Squad'
import MatchHistory from './components/MatchHistory'
import Armor from './components/Armor'
import Battlefield from './components/Battlefield'
import Recruitment from './components/Recruitment'
import EditToggle from './components/EditToggle'

function AppContent() {
  const [activeSection, setActiveSection] = useState('home')

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'squad', 'history', 'armor', 'battlefield', 'recruitment']
      const scrollPosition = window.scrollY + 120

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <Hero />
        <NextMatch />
        <PlayerOfTheMonth />
        <Squad />
        <MatchHistory />
        <Armor />
        <Battlefield />
        <Recruitment />
      </main>

      <footer className="border-t border-gray-200/60 py-16 px-6 bg-gray-50/30">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-klein font-bold tracking-wide-custom text-base">藤甲军</span>
            <span className="text-gray-300">·</span>
            <span className="text-text-secondary text-sm">Football Team</span>
          </div>
          <p className="text-text-secondary/60 text-xs tracking-wide leading-relaxed">
            披坚执锐 · 无畏前行 · Forged in Battle · Bound by Honor
          </p>
          <p className="text-text-secondary/40 text-xs mt-5">© 2024 Tengjiajun FC. All rights reserved.</p>
        </div>
      </footer>

      <EditToggle />
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App
