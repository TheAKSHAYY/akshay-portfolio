import React, { useEffect, useRef, useState } from 'react'

function ThePersonSection() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    obs.observe(sectionRef.current)
    const headline = headlineRef.current
    const reveal = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.18) headline.classList.add('is-reading')
      else if (!entry.isIntersecting) headline.classList.remove('is-reading')
    }, { threshold: [0, 0.18] })
    reveal.observe(headline)
    return () => {
      obs.disconnect()
      reveal.disconnect()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`ep-section ep-person-section ${visible ? 'ep-is-visible ep-visible' : ''}`}
      aria-label="01 — The Person"
    >
      <div className="ep-grain" aria-hidden="true" />
      <div className="ep-reg-mark ep-reg-tl" aria-hidden="true">◎</div>
      <div className="ep-reg-mark ep-reg-tr" aria-hidden="true">◎</div>

      <div className="ep-person-inner">

        <div className="ep-person-left">
          <div className="ep-chapter-eyebrow">
            <span className="ep-chapter-num">01</span>
            <span className="ep-chapter-rule" />
            <span className="ep-chapter-label">THE PERSON</span>
          </div>

          <h2 ref={headlineRef} className="ep-person-headline" aria-label="Not just code.">
            <span className="ep-headline-not" data-word="NOT">NOT</span>
            <span className="ep-headline-just" data-word="JUST">JUST</span>
            <span className="ep-headline-code" data-word="CODE.">CODE.</span>
          </h2>

          <div className="ep-archival-strip">
            <span className="ep-strip-item">AKSHAY SHARMA</span>
            <span className="ep-strip-sep">·</span>
            <span className="ep-strip-item">BCA STUDENT</span>
            <span className="ep-strip-sep">·</span>
            <span className="ep-strip-item">INDIA</span>
          </div>
        </div>

        <div className="ep-person-right">
          <p className="ep-person-pull-quote">
            “I like knowing what happens between a click and the answer on the screen.”
          </p>

          <div className="ep-person-bio-cols">
            <p className="ep-person-body">
              I’m a third-year BCA student in Bareilly. My favourite part of building software is working out how to store, query and serve the data behind it.
            </p>
            <p className="ep-person-body">
              I built <a href="https://xrounder.in/">XRounder ↗</a> so BCA students can choose their semester and find the right notes, quizzes and past papers in one place.
            </p>

          </div>

          <div className="ep-focus-block">
            <span className="ep-focus-label">// CURRENTLY</span>
            <ul className="ep-focus-list">
              <li><span className="ep-focus-bullet">—</span> Learning to build REST APIs with Java and Spring Boot</li>
              <li><span className="ep-focus-bullet">—</span> Practising DSA and comparing solutions for speed and memory use</li>
              <li><span className="ep-focus-bullet">—</span> Exploring how databases and APIs fit together in system design</li>
              <li><span className="ep-focus-bullet">—</span> Building the BCA Gurukul app</li>
            </ul>
          </div>

          <div className="ep-destination-card">
            <span className="ep-dest-label">DESTINATION</span>
            <span className="ep-dest-title">SOFTWARE DEVELOPER / SDE</span>
            <span className="ep-dest-sub">Java · Backend · Systems Architecture</span>
          </div>
        </div>
      </div>

      <div className="ep-section-rule" aria-hidden="true">
        <span className="ep-rule-line" />
        <span className="ep-rule-text">BAREILLY · INDIA</span>
        <span className="ep-rule-line" />
      </div>
    </section>
  )
}

export default React.memo(ThePersonSection)
