import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/site'
import BackToTop from './BackToTop'

export default function SystemNavbar({ items, activeSection, scrolled }) {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 961px)')
    const close = () => setOpen(false)
    const closeOutside = event => {
      if (!header.current.contains(event.target)) close()
    }
    const escape = event => {
      if (event.key !== 'Escape') return
      close()
      trigger.current.focus()
    }
    desktop.addEventListener('change', close)
    window.addEventListener('hashchange', close)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('hashchange', close)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className={'masthead' + (scrolled || open ? ' on-paper' : '')} ref={header}>
      <div className="masthead-inner">
        <a href="#hero" className="wordmark" aria-label="Akshay Sharma, home" onClick={() => setOpen(false)}>AKSHAY</a>
        <button
          type="button" ref={trigger} className="menu-toggle"
          aria-expanded={open} aria-controls="chapters" onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'} <span aria-hidden="true" />
        </button>
        <nav id="chapters" aria-label="Main navigation" className={open ? 'is-open' : ''}>
          {items.map(({ id, label }, index) => (
            <a key={id} href={'#' + id} aria-current={activeSection === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>
              <span aria-hidden="true">0{index + 1}</span>{label}
            </a>
          ))}
        </nav>
        {scrolled && !open && (
          <div className="masthead-tools">
            <a href={profile.links.github} className="masthead-github" target="_blank" rel="noreferrer">GitHub ↗</a>
            <BackToTop />
          </div>
        )}
      </div>
    </header>
  )
}
