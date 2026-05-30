import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Code2, Briefcase, ChevronDown } from 'lucide-react'

const roles = [
  'Full Stack Developer',
  'Banking Domain Expert',
  'React & TypeScript Engineer',
  'FastAPI / Python Developer',
  'Agentic AI Enthusiast',
]

function useTypewriter(words, speed = 90) {
  const [display, setDisplay] = useState('')
  const [idx, setIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    if (pause) return
    const word = words[idx % words.length]
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, display.length + 1)
        setDisplay(next)
        if (next === word) {
          setPause(true)
          setTimeout(() => { setDeleting(true); setPause(false) }, 1800)
        }
      } else {
        const next = word.slice(0, display.length - 1)
        setDisplay(next)
        if (next === '') { setDeleting(false); setIdx(i => i + 1) }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [display, deleting, idx, words, speed, pause])

  return display
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
})

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 80 }}>
      {/* Subtle grid background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(99,102,241,1) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,1) 1px,transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%', paddingTop: 32, paddingBottom: 32 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 48, alignItems: 'center' }}>

          {/* Left content */}
          <div style={{ maxWidth: 620 }}>
            {/* Greeting */}
            <motion.div variants={fadeUp(0.1)} initial="hidden" animate="visible">
              <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--gold)', letterSpacing: 2 }}>
                &gt;&nbsp;Hello, World! 👋
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeUp(0.22)} initial="hidden" animate="visible"
              style={{ fontSize: 'clamp(2.4rem,6vw,4.6rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, margin: '14px 0 10px' }}
            >
              I&apos;m <span className="gt">G Abhay Das</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              variants={fadeUp(0.34)} initial="hidden" animate="visible"
              style={{ fontSize: 'clamp(1rem,2.5vw,1.5rem)', fontWeight: 600, color: 'var(--text2)', height: 44, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}
            >
              <span style={{ color: 'var(--accent2)', fontFamily: 'var(--mono)' }}>{'<'}</span>
              <span style={{ minWidth: 300, fontFamily: 'var(--mono)' }}>
                {typed}
                <span style={{ animation: 'blink 1s step-end infinite', color: 'var(--accent)' }}>|</span>
              </span>
              <span style={{ color: 'var(--accent2)', fontFamily: 'var(--mono)' }}>{'/>'}</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeUp(0.46)} initial="hidden" animate="visible"
              style={{ color: 'var(--text2)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: 36 }}
            >
              Full Stack Developer at{' '}
              <strong style={{ color: 'var(--gold)' }}>Tata Consultancy Services</strong>,
              Chennai — building mission-critical applications for the{' '}
              <strong style={{ color: 'var(--text)' }}>banking domain</strong> with React,
              TypeScript, FastAPI & Agentic AI.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp(0.58)} initial="hidden" animate="visible"
              className="hero-btns" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 44 }}
            >
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-ghost">
                <Mail size={16} /> Contact Me
              </a>
            </motion.div>

            {/* Social + badge */}
            <motion.div
              variants={fadeUp(0.68)} initial="hidden" animate="visible"
              style={{ display: 'flex', gap: 10, alignItems: 'center' }}
            >
              {[
                { icon: <Code2 size={18} />, href: 'https://github.com/ABHAYDAS2002', label: 'GitHub' },
                { icon: <Briefcase size={18} />, href: 'https://www.linkedin.com/in/g-abhay-das-3183a52a4/', label: 'LinkedIn' },
                { icon: <Mail size={18} />, href: 'mailto:abhaydasg123@gmail.com', label: 'Email' },
              ].map(s => (
                <motion.a
                  key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.9 }}
                  style={{
                    width: 40, height: 40, borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.22)',
                    color: 'var(--text2)', transition: 'color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.22)'; e.currentTarget.style.color = 'var(--text)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.color = 'var(--text2)' }}
                >{s.icon}</motion.a>
              ))}
              <div style={{ height: 1, width: 50, background: 'var(--border)' }} />
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px',
                borderRadius: 20, background: 'rgba(52,211,153,0.08)',
                border: '1px solid rgba(52,211,153,0.25)', fontSize: 12, color: 'var(--green)',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
                Available for Work
              </div>
            </motion.div>
          </div>

          {/* Right: decorative code card (desktop only) */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="glass hero-code-card"
            style={{ padding: 28, minWidth: 290, fontFamily: 'var(--mono)', fontSize: 13, display: 'none' }}
          >
            {/* Window chrome */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
              {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
              ))}
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text3)' }}>portfolio.py</span>
            </div>
            {/* Code content */}
            <div style={{ lineHeight: 2.0, color: 'var(--text2)' }}>
              <div><span style={{ color: '#7dd3fc' }}>class </span><span style={{ color: '#fcd34d' }}>AbhayDas</span><span>:</span></div>
              <div style={{ paddingLeft: 16, color: 'var(--text3)' }}>&nbsp;&nbsp;# Full Stack Dev 🚀</div>
              <div style={{ paddingLeft: 16 }}>&nbsp;&nbsp;<span style={{ color: '#7dd3fc' }}>skills</span> = [</div>
              <div style={{ paddingLeft: 32 }}>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#86efac' }}>&apos;React&apos;</span>, <span style={{ color: '#86efac' }}>&apos;FastAPI&apos;</span>,</div>
              <div style={{ paddingLeft: 32 }}>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#86efac' }}>&apos;TypeScript&apos;</span>,</div>
              <div style={{ paddingLeft: 32 }}>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#86efac' }}>&apos;Agentic AI&apos;</span>]</div>
              <div style={{ paddingLeft: 16 }}>&nbsp;&nbsp;<span style={{ color: '#7dd3fc' }}>domain</span> = <span style={{ color: '#86efac' }}>&apos;Banking&apos;</span></div>
              <div style={{ paddingLeft: 16 }}>&nbsp;&nbsp;<span style={{ color: '#7dd3fc' }}>exp</span> = <span style={{ color: '#fcd34d' }}>2</span> <span style={{ color: 'var(--text3)' }}># years @ TCS</span></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)' }}
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
          <ChevronDown size={22} style={{ color: 'var(--text3)' }} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media(min-width:900px){ .hero-code-card { display:block !important; } }
      `}</style>
    </section>
  )
}
