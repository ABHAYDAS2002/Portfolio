import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'abhaydasg123@gmail.com',
    href: 'mailto:abhaydasg123@gmail.com',
    color: '#6366f1',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 9633351273',
    href: 'tel:+919633351273',
    color: '#22d3ee',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Address',
    value: 'Chakkayil Thazhathil Veedu, Panayil PO, Kottathala, Kollam, Kerala — 691507',
    color: '#a78bfa',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-desc">
            Have a project in mind or looking to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 44 }}>
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
          >
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 10 }}>Get In Touch</h3>
            <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.8, marginBottom: 28 }}>
              Whether you&apos;re looking for a Full Stack Developer, want to discuss a
              banking tech solution, or just want to say hello — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {contactInfo.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href || undefined}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }} viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  className="glass"
                  style={{ display: 'flex', gap: 14, padding: '16px 18px', alignItems: 'flex-start', cursor: c.href ? 'pointer' : 'default' }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 11, flexShrink: 0,
                    background: `${c.color}18`, border: `1px solid ${c.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color,
                  }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', marginBottom: 4, fontFamily: 'var(--mono)' }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>{c.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true, amount: 0.2 }}
          >
            <div className="glass" style={{ padding: 24, minHeight: 220, maxWidth: 420, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)', marginBottom: 6 }}>More about my work</div>
                <div style={{ fontSize: 14, color: 'var(--text)', fontWeight: 600, marginBottom: 18 }}>See my projects on GitHub</div>
                <a
                  href="https://github.com/ABHAYDAS2002"
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#a78bfa', fontWeight: 600, textDecoration: 'none' }}
                >
                  GitHub <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
