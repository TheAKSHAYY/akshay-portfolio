import React, { useState, useEffect, useRef } from 'react'

const skillGroups = [
  {
    id: 'languages',
    groupLabel: 'LANGUAGES',
    groupNum: '01',
    items: [
      {
        id: 'java', name: 'JAVA', tag: 'PRIMARY LANGUAGE', role: 'Core focus',
        description: 'I built a Java Swing app to register volunteers, search their records and save reports to local files.',
        topics: ['Classes and interfaces', 'Collections and generics', 'File handling and exceptions', 'Swing forms and tables'],
      },
      {
        id: 'javascript', name: 'JAVASCRIPT', tag: 'BROWSER APIS', role: 'Web projects',
        description: 'I used JavaScript to display questions, check answers and keep score in my Data Structures Quiz.',
        topics: ['Functions and arrays', 'DOM events', 'Promises and async/await', 'Fetch API'],
      },
      {
        id: 'sql', name: 'SQL', tag: 'RELATIONAL DATABASES', role: 'Learning',
        description: 'I’m practising queries that connect tables, like finding the lessons and quizzes that belong to a subject.',
        topics: ['SELECT and WHERE', 'Primary and foreign keys', 'JOINs', 'GROUP BY and COUNT'],
      },
    ],
  },
  {
    id: 'backend',
    groupLabel: 'BACKEND & FRAMEWORKS',
    groupNum: '02',
    items: [
      {
        id: 'spring-boot', name: 'SPRING BOOT', tag: 'JAVA REST APIS', role: 'Learning',
        description: 'I’m learning to build a REST endpoint and follow a request from the controller through the service to a database.',
        topics: ['Controllers and routes', 'Dependency injection', 'Request and response bodies', 'Spring Data JPA basics'],
      },
      {
        id: 'supabase', name: 'SUPABASE', tag: 'POSTGRESQL AND AUTH', role: 'XRounder',
        description: 'I use Supabase to keep student progress separate from the tools admins use to publish course material.',
        topics: ['PostgreSQL tables', 'Authentication', 'Row-level security', 'File storage'],
      },
    ],
  },
  {
    id: 'core',
    groupLabel: 'CORE',
    groupNum: '03',
    items: [
      {
        id: 'dsa', name: 'DSA', tag: 'DATA STRUCTURES AND ALGORITHMS', role: 'Practice',
        description: 'I practise in Java and compare how much time and memory different solutions need.',
        topics: ['Arrays and strings', 'Hash maps and sets', 'Two pointers', 'Time and space complexity'],
        devanagari: 'डीएसए',
      },
    ],
  },
  {
    id: 'tools',
    groupLabel: 'TOOLS & DEVELOPMENT',
    groupNum: '04',
    items: [
      {
        id: 'git', name: 'GIT', tag: 'VERSION CONTROL', role: 'Workflow',
        description: 'I use Git to compare changes, save working versions and keep experiments on separate branches.',
        topics: ['Commits', 'Branches', 'Merging', 'Reading diffs'],
      },
      {
        id: 'github', name: 'GITHUB', tag: 'PROJECT REPOSITORIES', role: 'Workflow',
        description: 'I keep my projects on GitHub, where I can review changes and see deployment checks for each commit.',
        topics: ['Repositories', 'Pull requests', 'README files', 'Build checks'],
      },
      {
        id: 'android', name: 'ANDROID', tag: 'MOBILE DEVELOPMENT', role: 'In progress',
        description: 'I’m building BCA Gurukul in Java to organise study material by semester, subject and unit.',
        topics: ['Activities and screens', 'Android layouts', 'Navigation', 'Connecting to Supabase'],
      },
      {
        id: 'react', name: 'REACT', tag: 'WEB INTERFACES', role: 'XRounder',
        description: 'I use React to build study pages, track quiz answers and show students how they scored.',
        topics: ['Components and props', 'State and hooks', 'TanStack Router', 'Data fetching'],
      },
    ],
  },
]

function TheStackSection() {
  const [expandedId, setExpandedId] = useState(null)
  const [sectionVisible, setSectionVisible] = useState(false)
  const [revealedGroups, setRevealedGroups] = useState(new Set())
  const sectionRef = useRef(null)
  const groupRefs = useRef([])

  // Section header reveal
  useEffect(() => {
    if (!sectionRef.current) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSectionVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  // Skill group sequential reveal as visitor scrolls down
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.groupIdx, 10)
            setRevealedGroups((prev) => {
              if (prev.has(idx)) return prev
              const next = new Set(prev)
              next.add(idx)
              return next
            })
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    groupRefs.current.forEach((ref) => {
      if (ref) obs.observe(ref)
    })
    return () => obs.disconnect()
  }, [])

  const toggle = (id) => setExpandedId(prev => prev === id ? null : id)

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`ep-section ep-stack-section ${sectionVisible ? 'ep-is-visible' : ''}`}
      aria-label="03 — Skills"
    >
      <div className="ep-grain" aria-hidden="true" />

      <div className="ep-stack-header">
        <div className="ep-chapter-eyebrow">
          <span className="ep-chapter-num">03</span>
          <span className="ep-chapter-rule" />
          <span className="ep-chapter-label">TECHNICAL SKILLS</span>
        </div>
        <h2 className="ep-stack-mega-title">
          <span>THE</span> <span className="ep-crimson">STACK.</span>
        </h2>
        <p className="ep-stack-lead">
          Select a skill to see how I use it and what I’m learning.
        </p>
      </div>

      <div className="ep-stack-grouped" >
        {skillGroups.map((group, gIdx) => (
          <div
            key={group.id}
            ref={el => { groupRefs.current[gIdx] = el }}
            data-group-idx={gIdx}
            className={`ep-skill-group ${revealedGroups.has(gIdx) ? 'ep-group-revealed' : ''}`}
          >
            {/* Group label header */}
            <div className="ep-group-label-row">
              <span className="ep-group-num">{group.groupNum}</span>
              <span className="ep-group-divider" />
              <span className="ep-group-label-text">{group.groupLabel}</span>
            </div>

            {/* Items in group */}
            <div className="ep-group-items">
              {group.items.map(item => {
                const isOpen = expandedId === item.id
                return (
                  <div
                    key={item.id}
                    className={`ep-stack-row ${isOpen ? 'ep-stack-row-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="ep-stack-row-head"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={'skill-' + item.id}
                    >
                      <span className="ep-stack-row-identity" data-tech={item.id}>
                        <span className="ep-stack-row-name">
                          {item.name}
                          {item.devanagari && (
                            <span className="ep-stack-devanagari-badge" lang="hi">{item.devanagari}</span>
                          )}
                        </span>
                        <span className="ep-stack-row-tag">{item.tag}</span>
                      </span>
                      <span className="ep-stack-row-right">
                        <span className="ep-stack-row-role">{item.role}</span>
                        <span className="ep-stack-toggle" aria-hidden="true">+</span>
                      </span>
                    </button>
                    <div id={'skill-' + item.id} className="ep-stack-drawer" hidden={!isOpen}>
                        <p className="ep-stack-desc">{item.description}</p>
                        <div className="ep-stack-topics">
                          {item.topics.map((t, i) => (
                            <div key={i} className="ep-stack-topic">
                              <span className="ep-topic-dash">—</span>
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default React.memo(TheStackSection)
