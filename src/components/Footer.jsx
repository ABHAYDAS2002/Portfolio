import { motion } from 'framer-motion'
import { Code2, Briefcase, Mail, Heart } from 'lucide-react'

const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact']
const socials = [
  { icon: <Code2 size={17} />, href: 'https://github.com/ABHAYDAS2002', label: 'GitHub' },
  { icon: <Briefcase size={17} />, href: 'https://www.linkedin.com/in/g-abhay-das-3183a52a4/', label: 'LinkedIn' },
  { icon: <Mail size={17} />, href: 'mailto:abhaydasg123@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg2)', padding: '52px 0 28px' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 36, marginBottom: 44 }}>
          {/* Brand */}
          <div style={{ maxWidth: 280 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'linear-gradient(135deg,#6366f1,#a78bfa)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#fff',
                boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
              }}>GAD</div>
              <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>G Abhay Das</span>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.75 }}>
              Full Stack Developer specializing in banking domain applications.
              Building the future of fintech, one commit at a time.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: 16, fontFamily: 'var(--mono)' }}>Navigation</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {navLinks.map(l => (
                <a key={l} href={`#${l.toLowerCase()}`}
                  style={{ color: 'var(--text2)', fontSize: 13, fontWeight: 500, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
                >{l}</a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: 16, fontFamily: 'var(--mono)' }}>Connect</p>
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(s => (
                <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }} whileTap={{ scale: 0.9 }}
                  style={{
                    width: 38, height: 38, borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(99,102,241,0.1)', border: '1px solid var(--border)',
                    color: 'var(--text2)', transition: 'color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.background = 'rgba(99,102,241,0.2)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text2)'; e.currentTarget.style.background = 'rgba(99,102,241,0.1)' }}
                >{s.icon}</motion.a>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: 8, fontFamily: 'var(--mono)' }}>Location</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
                Chennai, Tamil Nadu<br />
                <span style={{ color: 'var(--text3)', fontSize: 12 }}>(Hometown: Kollam, Kerala)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: 22 }} />

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <p style={{ color: 'var(--text3)', fontSize: 12 }}>
            © 2026 G Abhay Das. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

