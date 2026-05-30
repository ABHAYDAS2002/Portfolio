import { motion } from 'framer-motion'
import { Calendar, MapPin, Mail, Phone, Briefcase, Building2 } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6 } }),
}

const infos = [
  { icon: <Calendar size={14} />, label: 'Date of Birth', value: '10 January 2002' },
  { icon: <Briefcase size={14} />, label: 'Experience', value: '2+ Years @ TCS, Chennai' },
  { icon: <Mail size={14} />, label: 'Email', value: 'abhaydasg123@gmail.com' },
  { icon: <Phone size={14} />, label: 'Phone', value: '+91 9633351273' },
  { icon: <MapPin size={14} />, label: 'Address', value: 'Chakkayil Thazhathil Veedu, Panayil PO, Kottathala, Kollam, Kerala - 691507' },
]

const stats = [
  { val: '2+', label: 'Years Exp.' },
  { val: '10+', label: 'Projects' },
  { val: '6+', label: 'Tech Stacks' },
  { val: '1', label: 'MNC (TCS)' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <p className="section-label">About Me</p>
          <h2 className="section-title">Who I Am &amp; What I Do</h2>
          <p className="section-desc">
            A passionate Full Stack Developer crafting robust, scalable banking solutions.
          </p>
        </motion.div>

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.45fr', gap: 52, alignItems: 'start' }}>
          {/* Left: avatar + stats */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {/* Avatar */}
            <div style={{ position: 'relative', marginBottom: 32 }}>
              <div style={{ width: 220, height: 220, borderRadius: 24, margin: '0 auto', padding: 3, background: 'linear-gradient(135deg,#6366f1,#a78bfa,#22d3ee)' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: 21, background: 'linear-gradient(135deg,#0d0d1e,#111128)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                  <span style={{ fontSize: 58, fontWeight: 800, background: 'linear-gradient(135deg,#6366f1,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1 }}>
                    GAD
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', letterSpacing: 2 }}>G ABHAY DAS</span>
                </div>
              </div>
              {/* Status badge */}
              <div style={{
                position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)',
                display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
                background: 'rgba(13,13,30,0.95)', border: '1px solid rgba(52,211,153,0.35)',
                borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 600, color: 'var(--green)',
              }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }} />
                Available for Work
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="glass"
                  style={{ padding: '18px 14px', textAlign: 'center' }}
                  whileHover={{ borderColor: 'rgba(99,102,241,0.4)', boxShadow: '0 6px 24px rgba(99,102,241,0.12)' }}
                >
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent2)', lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: bio + info */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 14 }}>
              Full Stack Developer
            </h3>
            <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 14, fontSize: '0.97rem' }}>
              I&apos;m <strong style={{ color: 'var(--text)' }}>G Abhay Das</strong>, a driven Full Stack Developer
              with <strong style={{ color: 'var(--accent2)' }}>2+ years of experience</strong> at{' '}
              <strong style={{ color: 'var(--gold)' }}>Tata Consultancy Services</strong>, Chennai.
            </p>
            <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 14, fontSize: '0.97rem' }}>
              I specialize in building enterprise-grade web applications for the banking sector —
              this website focuses on finding risks and sending alerts.
            </p>
            <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 32, fontSize: '0.97rem' }}>
              My stack spans <em style={{ color: 'var(--accent)' }}>React, TypeScript, Lit</em> on the
              frontend and <em style={{ color: 'var(--cyan)' }}>FastAPI, Python, Agentic AI</em> on the backend,
              always focused on clean architecture, security, and performance.
            </p>

            {/* Info grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {infos.map((info, i) => (
                <motion.div
                  key={info.label} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  style={{
                    display: 'flex', gap: 10, padding: '11px 14px', borderRadius: 10,
                    background: 'rgba(17,17,40,0.5)', border: '1px solid var(--border)',
                    gridColumn: info.label === 'Address' ? 'span 2' : undefined,
                  }}
                >
                  <div style={{ color: 'var(--accent)', marginTop: 1, flexShrink: 0 }}>{info.icon}</div>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>{info.label}</div>
                    <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}