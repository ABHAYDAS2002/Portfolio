import { motion } from 'framer-motion'

const categories = [
  {
    title: 'Frontend',
    color: '#6366f1',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 92 },
      { name: 'Lit', level: 82 },
      { name: 'HTML / CSS', level: 90 },
    ],
  },
  {
    title: 'Backend',
    color: '#22d3ee',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'FastAPI', level: 88 },
      { name: 'REST APIs', level: 90 },
      { name: 'PostgreSQL', level: 80 },
      
    ],
  },
  {
    title: 'AI & Emerging Tech',
    color: '#a78bfa',
    skills: [
      { name: 'Agentic AI', level: 78 },
      { name: 'OpenAI API', level: 80 },
      { name: 'ML Fundamentals', level: 68 },
    ],
  },
  {
    title: 'Tools & DevOps',
    color: '#f59e0b',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Vite', level: 85 },
      { name: 'Postman', level: 88 },
      { name: 'VS Code', level: 96 },
    ],
  },
]

const techTags = [
  'React', 'TypeScript', 'JavaScript', 'Lit', 'Python', 'FastAPI',
  'Agentic AI', 'LangChain', 'PostgreSQL', 'Git',
  'REST APIs', 'HTML5', 'CSS3', 'Vite', 'OpenAI', 'SQL', 'WebSockets', 'Node.js',
]

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'linear-gradient(180deg,transparent,rgba(99,102,241,0.03),transparent)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-desc">
            A versatile stack spanning modern frontend frameworks, high-performance backends, and AI-driven development.
          </p>
        </motion.div>

        {/* Skill category cards */}
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24, marginBottom: 52 }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.1, duration: 0.6 }} viewport={{ once: true, amount: 0.15 }}
              whileHover={{ borderColor: cat.color + '44', boxShadow: `0 8px 36px ${cat.color}18` }}
              className="glass"
              style={{ padding: 28, transition: 'border-color 0.3s, box-shadow 0.3s' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color, boxShadow: `0 0 10px ${cat.color}` }} />
                <span style={{ fontWeight: 700, fontSize: 15 }}>{cat.title}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {cat.skills.map((sk, si) => (
                  <div key={sk.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>{sk.name}</span>
                      <span style={{ fontSize: 12, color: cat.color, fontFamily: 'var(--mono)', fontWeight: 600 }}>{sk.level}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 10, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sk.level}%` }}
                        transition={{ delay: ci * 0.1 + si * 0.07 + 0.3, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        style={{ height: '100%', borderRadius: 10, background: `linear-gradient(90deg,${cat.color}80,${cat.color})` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)', marginBottom: 14, fontFamily: 'var(--mono)' }}>
            // Technologies I work with
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {techTags.map((t, i) => (
              <motion.span
                key={t}
                className="tag"
                initial={{ opacity: 0, scale: 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, background: 'rgba(99,102,241,0.22)', borderColor: 'rgba(99,102,241,0.45)' }}
                style={{ cursor: 'default' }}
              >{t}</motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
