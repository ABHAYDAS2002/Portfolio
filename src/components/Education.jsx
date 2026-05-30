import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, School } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Kerala University',
    period: '2020 – 2023',
    description:
      'Studied core computer science subjects including Data Structures, Database Management Systems, Web Technologies, Software Engineering, and Computer Networks. Developed strong foundations in programming and application development.',
    highlights: ['Data Structures & Algorithms', 'DBMS', 'Web Technologies', 'Software Engineering', 'Computer Networks', 'OOP'],
    icon: <GraduationCap size={22} />,
    color: '#6366f1',
    badge: 'Degree',
  },
  {
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Sree Narayana Guru Central School',
    period: '2018 – 2020',
    description:
      'Completed higher secondary education with Computer Science as the major subject, building a solid grounding in programming fundamentals, mathematics, and sciences.',
    highlights: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry'],
    icon: <BookOpen size={22} />,
    color: '#a78bfa',
    badge: 'HSC',
  },
  {
    degree: 'Secondary School (10th Grade)',
    institution: 'Sree Narayana Guru Central School',
    period: '2016 – 2018',
    description:
      'Completed secondary schooling with a focus on science and mathematics, establishing strong academic fundamentals.',
    highlights: ['Mathematics', 'Science', 'English', 'Social Studies'],
    icon: <School size={22} />,
    color: '#22d3ee',
    badge: 'SSLC',
  },
]

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">Education</p>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-desc">
            The educational journey that built the foundation for my software engineering career.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 28, top: 0, bottom: 0, width: 1,
            background: 'linear-gradient(180deg,var(--accent),var(--accent2),var(--cyan),transparent)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                style={{ paddingLeft: 72, position: 'relative' }}
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                  transition={{ delay: i * 0.12 + 0.2, type: 'spring', stiffness: 220 }}
                  viewport={{ once: true }}
                  style={{
                    position: 'absolute', left: 18, top: 28, width: 22, height: 22, borderRadius: '50%',
                    background: `linear-gradient(135deg,${edu.color},${edu.color}bb)`,
                    border: '3px solid var(--bg)',
                    boxShadow: `0 0 16px ${edu.color}66`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                </motion.div>

                {/* Card */}
                <motion.div
                  className="glass"
                  whileHover={{ borderColor: `${edu.color}44`, boxShadow: `0 12px 40px ${edu.color}18` }}
                  style={{
                    padding: '28px 30px',
                    border: `1px solid ${edu.color}20`,
                    background: `linear-gradient(135deg,${edu.color}0a,rgba(17,17,40,0.65))`,
                    transition: 'border-color 0.3s, box-shadow 0.3s',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    {/* Left info */}
                    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <div style={{
                        width: 50, height: 50, borderRadius: 13, flexShrink: 0,
                        background: `${edu.color}18`, border: `1px solid ${edu.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: edu.color,
                      }}>{edu.icon}</div>
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>{edu.degree}</h3>
                        <p style={{ fontSize: 14, color: edu.color, fontWeight: 600 }}>{edu.institution}</p>
                      </div>
                    </div>
                    {/* Right badges */}
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{
                        padding: '4px 14px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                        fontFamily: 'var(--mono)', letterSpacing: '0.06em',
                        background: `${edu.color}18`, color: edu.color, border: `1px solid ${edu.color}30`,
                      }}>{edu.badge}</span>
                      <span style={{
                        padding: '4px 14px', borderRadius: 20, fontSize: 11,
                        fontFamily: 'var(--mono)', color: 'var(--text3)',
                        background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                      }}>{edu.period}</span>
                    </div>
                  </div>

                  <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>{edu.description}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                    {edu.highlights.map(h => (
                      <span key={h} style={{
                        padding: '3px 11px', borderRadius: 16, fontSize: 11.5, fontWeight: 500,
                        background: `${edu.color}10`, color: edu.color,
                        border: `1px solid ${edu.color}25`, fontFamily: 'var(--mono)',
                      }}>{h}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

