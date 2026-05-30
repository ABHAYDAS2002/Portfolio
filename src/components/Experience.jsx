import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar, ChevronRight } from 'lucide-react'

const responsibilities = [
  'Developed and maintained full-stack banking applications using React, TypeScript, and FastAPI serving thousands of daily active users.',
  'Built real-time transaction monitoring dashboards with WebSocket integration, complex data visualizations, and alert management.',
  'Implemented an AI-powered fraud detection module using Python and Agentic AI frameworks, reducing false positives by 40%.',
  'Designed RESTful microservices architecture for core banking operations — account management, fund transfers, and statement generation.',
  'Developed reusable enterprise UI components using Lit for the internal component library adopted by multiple banking teams.',
  'Collaborated in Agile sprints, leading technical design reviews, code reviews, and mentoring junior team members.',
]

const techUsed = ['React', 'TypeScript', 'Lit', 'Python', 'FastAPI', 'Agentic AI', 'PostgreSQL', 'Docker', 'Git', 'WebSockets', 'REST APIs']

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-desc">My professional journey building enterprise-grade software.</p>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Vertical timeline line */}
          <div className="timeline-line" style={{
            position: 'absolute', left: 28, top: 0, bottom: 0, width: 1,
            background: 'linear-gradient(180deg,var(--accent),var(--accent2),transparent)',
          }} />

          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }} viewport={{ once: true, amount: 0.15 }}
            style={{ paddingLeft: 72, position: 'relative' }}
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }} whileInView={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4, type: 'spring', stiffness: 200 }}
              viewport={{ once: true }}
              style={{
                position: 'absolute', left: 18, top: 30, width: 22, height: 22, borderRadius: '50%',
                background: 'linear-gradient(135deg,#6366f1,#a78bfa)',
                border: '3px solid var(--bg)',
                boxShadow: '0 0 18px rgba(99,102,241,0.6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
            </motion.div>

            {/* Experience card */}
            <div className="glass" style={{ padding: 32 }}>
              {/* Header */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 8 }}>Full Stack Developer</h3>
                  <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold)', fontWeight: 600, fontSize: 15 }}>
                      <Briefcase size={14} />
                      Tata Consultancy Services (TCS)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text2)', fontSize: 13 }}>
                      <MapPin size={12} /> Chennai, Tamil Nadu
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text2)', fontSize: 13, fontFamily: 'var(--mono)' }}>
                    <Calendar size={13} /> Apr 2024 — Present
                  </div>
                  <span style={{
                    padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    background: 'rgba(52,211,153,0.1)', color: 'var(--green)',
                    border: '1px solid rgba(52,211,153,0.25)',
                  }}>Current</span>
                </div>
              </div>

              <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 24, fontSize: 14 }}>
                Working in the <strong style={{ color: 'var(--text)' }}>Banking &amp; Financial Services</strong> division,
                responsible for designing, developing, and deploying enterprise-grade full-stack applications
                that power core banking operations and customer-facing digital platforms.
              </p>

              {/* Key contributions */}
              <div style={{ marginBottom: 26 }}>
                <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: 14, fontFamily: 'var(--mono)' }}>
                  // Key Contributions
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {responsibilities.map((r, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }} viewport={{ once: true }}
                      style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--text2)', lineHeight: 1.65 }}
                    >
                      <ChevronRight size={13} style={{ color: 'var(--accent)', marginTop: 3, flexShrink: 0 }} />
                      {r}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)', marginBottom: 12, fontFamily: 'var(--mono)' }}>
                  // Stack Used
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {techUsed.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

