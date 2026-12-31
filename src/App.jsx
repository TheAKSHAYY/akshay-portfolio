import { useEffect, useState } from 'react'
import SystemNavbar from './components/SystemNavbar'
import HeroSystem from './components/HeroSystem'
import ThePersonSection from './components/ThePersonSection'
import EvidenceRoom from './components/EvidenceRoom'
import TheStackSection from './components/TheStackSection'
import DevLogSection from './components/DevLogSection'
import StillBuildingSection from './components/StillBuildingSection'
import TheLastFrameSection from './components/TheLastFrameSection'
import ScrollProgressBar from './components/ScrollProgressBar'
import './styles.css'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'focus', label: 'Focus' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const chapters = sections.map(({ id }) => document.getElementById(id))
    let positions = []
    let frame
    const update = () => {
      frame = null
      const y = window.scrollY
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 2
      const chapter = positions.findLast(item => item.top <= y + window.innerHeight * .25)
      setActiveSection(atEnd ? 'contact' : chapter?.id ?? 'hero')
      setScrolled(y > 56)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    // Recompute after font loads, rotating the screen or expanding a skill.
    const measure = () => {
      positions = chapters.map(el => ({ id: el.id, top: el.getBoundingClientRect().top + window.scrollY }))
      onScroll()
    }
    const sizes = new ResizeObserver(measure)
    chapters.forEach(el => sizes.observe(el))
    sizes.observe(document.getElementById('hero'))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    measure()

    const target = chapters.find(el => '#' + el.id === location.hash)
    if (target && window.scrollY === 0) target.scrollIntoView({ behavior: 'instant' })
    return () => {
      sizes.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="sde-portfolio-app">
      <ScrollProgressBar />
      <SystemNavbar items={sections} activeSection={activeSection} scrolled={scrolled} />
      <main className="sde-main-content">
        <HeroSystem />
        <ThePersonSection />
        <EvidenceRoom />
        <TheStackSection />
        <DevLogSection />
        <StillBuildingSection />
      </main>
      <TheLastFrameSection />
    </div>
  )
}
