import React, { useEffect, useRef, useState } from 'react'

const featured = [
  {
    name: 'XRounder', repo: 'XRounder', url: 'https://www.xrounder.in/',
    type: 'Education', image: 'xrounder-home.jpg', alt: 'XRounder course and study tools homepage',
    summary: 'BCA students can pick their semester, find notes and past papers, and practise with quizzes.',
    tech: 'React · TypeScript · Supabase',
    note: 'I grouped each subject by semester and unit so notes, quizzes and past papers stay together. Supabase stores attempts and bookmarks, with access rules for students and admins.',
  },
  {
    name: 'Wavelength', repo: 'Wavelength', url: 'https://wavelenngth.vercel.app/', type: 'Creator tools',
    image: 'weblength-home.jpg', alt: 'Wavelength YouTube creator studio homepage and sample video plan',
    summary: 'Turn a YouTube idea into a title, thumbnail concept, script and shot list in English, Hindi or Hinglish.',
    tech: 'React · TypeScript · Node.js',
    note: 'I built a preview that shows a title and thumbnail together in a YouTube feed. A Node.js service turns the finished layout into a 1280 × 720 image.',
  },
  {
    name: 'E-Paper Studio', repo: 'e-paper', url: 'https://e-paper-chi.vercel.app/', type: 'Publishing',
    image: 'epaper-home.jpg', alt: 'E-Paper Studio Hindi landing page for creating a newspaper',
    summary: 'Arrange stories and photos on a newspaper page, set Hindi type and export a print-ready PDF.',
    tech: 'React · TypeScript · PDF',
    note: 'I used local Devanagari fonts for Hindi headlines and body text. The editor flags stories that overflow a column before the browser exports the PDF.',
  },
]

const other = [
  ['Volunteer Management System', 'Volunteer-Management-System', 'Java · Swing', 'Register volunteers, search records and export reports.', 'volunteer_screenshot.jpg'],
  ['SmartDrive AI', 'SmartDrive-AI', 'Python · SQLite', 'Preview file moves, approve them and undo changes later.', 'smartdrive_screenshot.jpg'],
  ['Data Structures Quiz', 'data-structure-quiz-', 'JavaScript · HTML', 'Answer questions on arrays, trees and sorting, then review your score.', 'dsa_quiz_screenshot.jpg'],
]

const asset = file => import.meta.env.BASE_URL + 'assets/' + file
const github = repo => 'https://github.com/TheAKSHAYY/' + repo

export default function EvidenceRoom() {
  const section = useRef(null)
  const viewer = useRef(null)
  const touch = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .2) entry.target.classList.add('work-enter')
        else if (!entry.isIntersecting) entry.target.classList.remove('work-enter')
      }
    }, { threshold: [0, .2] })
    section.current.querySelectorAll('.work-copy').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  const [selected, setSelected] = useState(null)
  const preview = featured[selected]
  useEffect(() => {
    if (preview && !viewer.current.open) viewer.current.showModal()
  }, [preview])
  const step = direction => setSelected(current =>
    (current + direction + featured.length) % featured.length
  )
  return (
    <section ref={section} id="projects" className="work-show" aria-labelledby="work-title">
      <div className="work-inner">
        <header className="work-head">
          <div className="ep-chapter-eyebrow">
            <span className="ep-chapter-num">02</span><span className="ep-chapter-rule" />
            <span className="ep-chapter-label">SELECTED WORK</span>
          </div>
          <h2 id="work-title" aria-label="What I’ve built.">
            <span data-word="WHAT">WHAT</span>{' '}
            <span data-word="I’VE">I’VE</span>{' '}
            <em data-word="BUILT.">BUILT.</em>
          </h2>
        </header>
        {featured.map((project, index) => (
          <article key={project.repo} className="work-feature">
            <div className="work-copy">
              <div className="work-label"><b>0{index + 1}</b>{project.type}</div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="work-tech" aria-label="Technologies">
                {project.tech.split(' · ').map(tool => <li key={tool}>{tool}</li>)}
              </ul>
              <div className="work-actions">
                {project.url && <a aria-label={"Live demo for " + project.name} href={project.url} target="_blank" rel="noreferrer">Live demo ↗</a>}
                <a href={github(project.repo)} target="_blank" rel="noreferrer" aria-label={'View ' + project.name + ' on GitHub'}>GitHub ↗</a>
              </div>
            </div>
            <button className="work-shot" aria-label={'Enlarge ' + project.name + ' screenshot'} aria-haspopup="dialog" onClick={() => setSelected(index)}>
              <img src={asset(project.image)} width="1440" height="900" loading="lazy" decoding="async" alt={project.alt} />
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5" />
                </svg>
              </span>
            </button>
          </article>
        ))}
        <h3 className="work-other">More projects</h3>
        <div className="work-grid">
          {other.map(([name, repo, tech, summary, image]) => (
            <a key={repo} href={github(repo)} target="_blank" rel="noreferrer">
              <img loading="lazy" decoding="async" src={asset(image)} alt="" />
              <div className="work-label">{tech} <span>GitHub ↗</span></div>
              <h4>{name}</h4><p>{summary}</p>
            </a>
          ))}
        </div>
      </div>
      <dialog
        className="work-view"
        ref={viewer}
        aria-label="Project preview"
        onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1)
          if (event.key === 'ArrowRight') step(1)
        }}
        onClick={event => {
          if (event.target === viewer.current) viewer.current.close()
        }}
      >
        {preview && (
          <article className="preview-content">
            <header>
              <strong aria-live="polite">{preview.name}</strong>
              <button aria-label="Previous project" onClick={() => step(-1)}>←</button>
              <button aria-label="Next project" onClick={() => step(1)}>→</button>
              <button aria-label="Close preview" onClick={() => viewer.current.close()}>×</button>
            </header>
            <img key={preview.repo} src={asset(preview.image)} alt={preview.alt}
              width="1440" height="900" draggable={false}
              onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null }}
              onTouchCancel={() => { touch.current = null }}
              onTouchEnd={e => {
                if (!touch.current) return
                const dx = e.changedTouches[0].clientX - touch.current.clientX
                const dy = e.changedTouches[0].clientY - touch.current.clientY
                touch.current = null
                if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1)
              }}
            />
            <div className="preview-caption">
              <p>{preview.note}</p>
              <div className="work-actions">
                <a href={preview.url} target="_blank" rel="noreferrer">Live demo ↗</a>
                <a href={github(preview.repo)} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
          </article>
        )}
      </dialog>
    </section>
  )
}
