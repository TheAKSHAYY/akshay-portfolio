import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/site'
import '../postcard.css'

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit',
})

function BareillyTime() {
  const [time, setTime] = useState(() => localTime.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(localTime.format(new Date())), 10000)
    return () => clearInterval(timer)
  }, [])
  return <span className="post-time">Bareilly <span>·</span> {time} IST</span>
}

function Postmark() {
  return (
    <span className="postage" aria-hidden="true">
      <span className="stamp">
        <span lang="hi">भारत</span>
        <img src="/assets/akshay_suit_cutout.png" alt="" loading="lazy" />
        <b>INDIA</b>
      </span>
      <svg viewBox="0 0 180 80" className="ink-mark" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="118" cy="40" r="37" />
        <circle cx="118" cy="40" r="33" />
        <path id="postmark-arc" d="M94 40a24 24 0 1 1 48 0" stroke="none" />
        <g fill="currentColor" stroke="none" textAnchor="middle">
          <text><textPath href="#postmark-arc" startOffset="50%">BAREILLY</textPath></text>
          <text x="118" y="44">UP · IN</text>
          <path d="m118 52 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" />
        </g>
        <path d="M88 32h60M88 49h60" />
        {[22, 30, 38, 46, 54].map(y => <path key={y} d={'M0 ' + y + 'q12 -8 24 0t24 0t24 0t22 0'} />)}
      </svg>
    </span>
  )
}

function Postcard() {
  const [writing, setWriting] = useState(false)
  const [message, setMessage] = useState('')
  const toggle = useRef(null)

  const openDraft = event => {
    event.preventDefault()
    const note = message.trim().replace(/\r?\n/g, '\r\n')
    const subject = encodeURIComponent('Hello from your portfolio')
    const body = encodeURIComponent('Hi Akshay,\r\n\r\n' + note)
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
  }
  return (
    <div className="postcard" data-writing={writing}
      onKeyDown={event => {
        if (event.key === 'Escape' && writing) {
          setWriting(false)
          toggle.current.focus()
        }
      }}>
      <button ref={toggle} type="button" className="flip-note" aria-controls="postcard-editor"
        aria-expanded={writing} onClick={() => setWriting(!writing)}>
        <svg viewBox="0 0 28 22" width="26" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
          <path d="M8 12V2h12v10M8 17v3h12v-3M4 9c-7 4-1 8 10 8s17-4 10-8M17 14l-3 3 3 3" />
        </svg>
        {writing ? 'View illustration' : 'Flip to write a postcard'}
      </button>
      <div className="postcard-stage">
        <div className="postcard-paper">
          <div className="card-face postcard-front" aria-hidden={writing}>
            <div className="print">
              <img src="/assets/bareilly.webp" alt="An illustrated Bareilly street, with bicycles, rickshaws and a clock tower in the evening sun."
                width="1536" height="1024" loading="lazy" decoding="async" />
              <span className="greetings">Greetings from</span>
              <span className="city">Bareilly</span>
              <span className="city-hi" lang="hi">बरेली</span>
            </div>
          </div>
          <form className="card-face postcard-back" id="postcard-editor" onSubmit={openDraft} inert={!writing}>
            <Postmark />
            <div className="note-address">
              <span>Post card</span>
              <strong>Akshay Sharma</strong>
              <span>Bareilly, India</span>
            </div>
            <label htmlFor="postcard-message">Hi Akshay,</label>
            <textarea id="postcard-message" rows="4" aria-label="Your postcard message"
              placeholder="Write your note here…" maxLength={400} required
              value={message} onChange={e => setMessage(e.target.value)} />
            <button className="post-draft" type="submit">Open email draft ↗</button>
          </form>
        </div>
      </div>
    </div>
  )
}

function ContactActions() {
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    clearTimeout(timer.current)
    setCopied(false)
    try {
      await navigator.clipboard.writeText(profile.email)
      setManual(false)
      setCopied(true)
      timer.current = setTimeout(() => setCopied(false), 3000)
    } catch {
      setManual(true)
    }
  }
  return (
    <div className="post-email">
      <button type="button" className="post-mail" onClick={() => { window.location.href = 'mailto:' + profile.email }}>
        <svg width="22" height="20" viewBox="0 0 24 20" strokeWidth="1.6" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="1.5" y="2" width="21" height="16" rx="1.5" /><path d="M2 3l10 8L22 3" />
        </svg>
        Email me
      </button>
      <button type="button" className="copy-mail" aria-label="Copy email address" onClick={copy}>
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true">
          {copied ? <path d="m4 12 5 5L20 6" /> : <>
            <rect x="8" y="8" width="13" height="13" rx="2" /><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
          </>}
        </svg>
        <span role="status">{copied ? 'Copied!' : 'Copy email'}</span>
      </button>
      {manual && <input type="text" readOnly autoFocus value={profile.email}
        aria-label="Email address for manual copying" onFocus={e => e.target.select()}
        onClick={e => e.target.select()} onBlur={() => setManual(false)} />}
    </div>
  )
}

export default function TheLastFrameSection() {
  const contact = useRef(null)

  useEffect(() => {
    // A direct postcard link can load before React mounts the footer.
    if (window.location.hash === '#contact' && window.scrollY === 0) {
      contact.current.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <footer ref={contact} id="contact" aria-label="06 — Contact" className="post-office">
      <div className="ep-grain" aria-hidden="true" />
      <div className="post-inner">
        <div className="post-heading">
          <span>06 <i /> Contact</span>
          <BareillyTime />
        </div>
        <div className="post-layout">
          <div className="post-invite">
            <h2 aria-label="Let’s connect.">Let’s <em>connect.</em></h2>
            <p>Have a project in mind, a Java role to share, or just want to say hi?</p>
            <ContactActions />
          </div>
          <Postcard />
        </div>
        <div className="post-footer">
          <span>Akshay Sharma</span>
          <nav aria-label="Social links">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.links.xrounder} target="_blank" rel="noreferrer">XRounder ↗</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
