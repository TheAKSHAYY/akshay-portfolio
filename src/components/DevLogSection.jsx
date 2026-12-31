import React, { useEffect, useRef, useState } from 'react'

const devLog = [
  {
    id: 'foundation', year: '2024', title: 'STARTED BCA',
    headline: 'I studied programming in C.',
    body: 'At college in Bareilly, I started learning how a program uses memory and how a database organises records.',
  },
  {
    id: 'volunteers', year: '2026', title: 'VOLUNTEER MANAGEMENT',
    headline: 'I built a desktop app with Java Swing.',
    body: 'I separated the forms from the code that adds, edits and searches volunteer records. The app saves them locally and can export a report.',
  },
  {
    id: 'xrounder', year: '2026', title: 'XROUNDER',
    headline: 'I wanted my notes and past papers in the same place.',
    body: 'I organised them by semester and subject, then added quizzes so students could test what they’d just studied.',
  },
  {
    id: 'wavelength', year: '2026', title: 'WAVELENGTH',
    headline: 'I built a workspace for planning YouTube videos.',
    body: 'Creators can compare how titles and thumbnails look together, draft a script in Hindi or English, and read it from a teleprompter.',
  },
  {
    id: 'epaper', year: '2026', title: 'E-PAPER STUDIO',
    headline: 'I took a newspaper from layout to PDF in the browser.',
    body: 'The editor handles Hindi typography, flows stories across columns and warns when a story is too long for its space.',
  },
  {
    id: 'next', year: 'NOW', title: 'JAVA AND BACKEND DEVELOPMENT',
    headline: 'I’m learning how a request becomes a response.',
    body: 'I’m practising Java, working through DSA problems and learning how REST endpoints connect to a database.',
  },
]

function DevLogSection() {
  const sectionRef = useRef(null)
  const entryRefs = useRef([])
  const [sectionVisible, setSectionVisible] = useState(false)
  const [revealedEntries, setRevealedEntries] = useState(new Set())

  // Section header - subtle one-time reveal
  useEffect(() => {
    if (!sectionRef.current) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSectionVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  // Entry-by-entry reveal - unobserve immediately once revealed
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.entryIdx, 10)
            setRevealedEntries(prev => {
              if (prev.has(idx)) return prev
              const next = new Set(prev)
              next.add(idx)
              return next
            })
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    entryRefs.current.forEach(ref => { if (ref) obs.observe(ref) })
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={`ep-section ep-devlog-section ${sectionVisible ? 'ep-is-visible' : ''}`}
      aria-label="04 — Development Log"
    >
      <div className="ep-grain" aria-hidden="true" />

      <div className="ep-devlog-header">
        <div className="ep-chapter-eyebrow">
          <span className="ep-chapter-num">04</span>
          <span className="ep-chapter-rule" />
          <span className="ep-chapter-label">DEVELOPMENT LOG</span>
        </div>
        <h2 className="ep-devlog-title">
          THE <span className="ep-crimson">TIMELINE.</span>
        </h2>
        <p className="ep-devlog-lead">
          From my first Java programs to tools for students and creators.
        </p>
      </div>

      <div className="ep-timeline-wrap">
        <div className="ep-timeline-entries">
          {devLog.map((entry, idx) => (
            <div
              key={entry.id}
              ref={el => { entryRefs.current[idx] = el }}
              data-entry-idx={idx}
              className={`ep-log-entry ${entry.id === 'next' ? 'ep-log-progress' : 'ep-log-done'} ${revealedEntries.has(idx) ? 'ep-entry-revealed' : ''}`}
              style={{ transitionDelay: revealedEntries.has(idx) ? `${idx * 0.06}s` : '0s' }}
            >
              <div className="ep-log-node-wrap">
                <div className="ep-log-node" />
                <span className="ep-log-year">{entry.year}</span>
              </div>

              <div className="ep-log-content">
                <h3 className="ep-log-title">{entry.title}</h3>
                <p className="ep-log-headline">{entry.headline}</p>
                <p className="ep-log-body">{entry.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default React.memo(DevLogSection)
