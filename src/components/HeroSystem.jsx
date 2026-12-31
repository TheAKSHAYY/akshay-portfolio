import { memo, useEffect, useRef } from 'react'
import { profile } from '../data/site'

function HeroSystem() {
  const poster = useRef(null)
  useEffect(() => {
    const el = poster.current
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let frame
    let height = el.offsetHeight
    const update = () => {
      frame = null
      const y = Math.max(0, window.scrollY)
      el.style.setProperty('--progress', Math.min(1, y / height))
      el.style.setProperty('--converge', Math.min(1, y / 145))
    }
    const scroll = () => {
      if (motion.matches && window.scrollY <= height && !frame) frame = requestAnimationFrame(update)
    }
    const resize = () => {
      height = el.offsetHeight
      scroll()
    }
    const size = new ResizeObserver(resize)
    size.observe(el)
    window.addEventListener('scroll', scroll, { passive: true })
    motion.addEventListener('change', scroll)
    scroll()
    return () => {
      size.disconnect()
      window.removeEventListener('scroll', scroll)
      motion.removeEventListener('change', scroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="hero" ref={poster} className="cover" aria-label="Introduction" tabIndex={-1}>
      <div className="ep-grain" aria-hidden="true" />
      <h1 className="cover-title">
        <span className="giant-word">Akshay<small aria-hidden="true">[Inसेन]</small></span>{' '}
        <span className="giant-word">Sharma</span>
      </h1>
      <div className="cover-notes">
        <p className="cover-role">Java Developer<span>Backend · SQL</span></p>
        <div className="cover-links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.links.xrounder} target="_blank" rel="noreferrer">XRounder ↗</a>
        </div>
      </div>
      <div className="cover-portrait">
        <img src="/assets/akshay_suit_cutout.png" alt="Akshay Sharma" width="1024" height="682"
          fetchPriority="high" decoding="async" />
      </div>
      <div className="cover-base">
        <div>
          <p>I build tools for students and creators.</p>
          <span>Bareilly · India</span>
        </div>
        <a className="explore" href="#about" aria-label="Scroll to explore">
          <span>Scroll to explore</span>
          <svg width="20" height="26" viewBox="0 0 20 26" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
            <path d="M10 2v21m-7-7 7 7 7-7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

export default memo(HeroSystem)
