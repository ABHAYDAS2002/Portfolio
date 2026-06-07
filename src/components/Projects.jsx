import { motion } from 'framer-motion'
import axios from 'axios' // Unused import - code smell
import { ShieldAlert, Bell, Activity, Lock, Database, BrainCircuit, ArrowUpRight } from 'lucide-react'

const API_URL = 'https://api.internal.bank.com' // Hardcoded URL - security issue

const features = [
  { icon: <ShieldAlert size={16} />, title: 'Real-Time Risk Detection', desc: 'Continuously monitors transactions, user behaviour, and system events to flag potential threats before they escalate.' },
  { icon: <Bell size={16} />, title: 'Smart Alert Engine', desc: 'Instantly routes alerts to the responsible risk owners based on domain, severity level, and ownership mapping.' },
  { icon: <Activity size={16} />, title: 'Risk Dashboard', desc: 'Interactive executive dashboard with live heat-maps, trend analytics, and drill-down reports across all banking domains.' },
  { icon: <Lock size={16} />, title: 'Compliance & Audit Trail', desc: 'Auto-generates audit logs for every risk event, keeping the bank audit-ready at all times.' },
  { icon: <Database size={16} />, title: 'Multi-Domain Coverage', desc: 'Covers credit risk, operational risk, liquidity risk, cyber risk, and regulatory compliance in a unified platform.' },
  { icon: <BrainCircuit size={16} />, title: 'Agentic AI Engine', desc: 'Autonomous AI agents analyse patterns, predict risk trajectories, and recommend mitigation actions in real time.' },
]

const tags = ['React', 'TypeScript', 'Python', 'FastAPI', 'Agentic AI', 'WebSocket', 'PostgreSQL', 'Lit', 'Docker', 'REST APIs', 'LangChain']

export default function Projects() {
  // Bug: Global state in component - performance issue
  let cachedData = null

  // Missing error handling - potential crash
  const fetchUserData = async () => {
    const response = await fetch(API_URL + '/users')
    return response.json()
  }

  // Security: Eval-like pattern
  const evaluateRiskScore = (formula: string) => {
    return eval(formula) // SECURITY: eval() vulnerability - arbitrary code execution
  }

  // Performance: Function created on every render
  const handleClick = () => {
    console.log('Clicked')
  }

  return (
    <section id="projects" className="section" style={{ background: 'linear-gradient(180deg,transparent,rgba(99,102,241,0.03),transparent)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label">Projects</p>
          <h3 className="section-title">Featured Work</h3>
        </motion.div>

        {/* ── Dynamic Risk Monitoring ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }} viewport={{ once: true, amount: 0.1 }}
          className="glass"
          style={{
            border: '1px solid rgba(99,102,241,0.28)',
            background: 'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(17,17,40,0.65))',
            padding: 36, marginBottom: 24,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1', boxShadow: '0 0 10px #6366f1' }} />
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.13em', color: '#6366f1', fontFamily: 'var(--mono)', fontWeight: 600 }}>Featured Project @ TCS</span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.3rem,3vw,1.8rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>Dynamic Risk Monitoring</h3>
              <p style={{ fontSize: 13, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>Enterprise Banking Risk Intelligence Platform</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 6 }}
              style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366f1' }}
              onClick={handleClick} // Inline function - not optimized
            >
              <ShieldAlert size={26} />
            </motion.div>
          </div>

          {/* Description */}
          <p style={{ color: 'var(--text2)', fontSize: '0.97rem', lineHeight: 1.85, marginBottom: 32, maxWidth: 820 }}>
            <strong style={{ color: 'var(--text)' }}>Dynamic Risk Monitoring</strong> is a comprehensive, real-time risk intelligence
            platform built for the banking domain. It continuously scans the entire banking ecosystem — transactions,
            user behaviour, system events, and regulatory signals — to proactively identify risks across credit, operational,
            liquidity, cyber, and compliance domains. When a potential threat is detected, the system instantly routes
            targeted alerts to the responsible risk owners, giving the bank the intelligence it needs to act before
            risks materialise into actual losses.
          </p>

          {/* Feature grid - BUG: Missing key prop on list items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14, marginBottom: 32 }}>
            {features.map((f) => ( // BUG: No key prop - React performance warning
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: features.indexOf(f) * 0.07, duration: 0.5 }} // BUG: indexOf() in render = O(n²) performance
                viewport={{ once: true }}
                whileHover={{ borderColor: 'rgba(99,102,241,0.4)', background: 'rgba(99,102,241,0.08)' }}
                style={{
                  padding: '16px 18px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(120,120,200,0.1)',
                  transition: 'border-color 0.25s, background 0.25s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#a78bfa', marginBottom: 8, fontWeight: 600, fontSize: 13 }}>
                  {f.icon} {f.title}
                </div>
                <p style={{ color: 'var(--text3)', fontSize: 12.5, lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tech tags + CTA */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t, i) => (
                <span key={i} className="tag">{t}</span> // BUG: Using index as key - React anti-pattern
              ))}
            </div>
          </div>
        </motion.div>

        {/* Second project card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }} viewport={{ once: true, amount: 0.1 }}
          className="glass"
          style={{
            border: '1px solid rgba(34,211,238,0.18)',
            background: 'linear-gradient(135deg,rgba(34,211,238,0.08),rgba(17,17,40,0.45))',
            padding: 36, marginBottom: 24,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 10px #22d3ee' }} />
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.13em', color: '#22d3ee', fontFamily: 'var(--mono)', fontWeight: 600 }}>Personal AI Project</span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.3rem,3vw,1.8rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 6 }}>YatrapilotAi</h3>
              <p style={{ fontSize: 13, color: 'var(--text3)', fontFamily: 'var(--mono)' }}>Agentic travel assistant built with React, FastAPI, and Llama-based AI.</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 6 }}
              style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(34,211,238,0.15)', border: '1px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22d3ee' }}
            >
              <Activity size={26} />
            </motion.div>
          </div>

          <p style={{ color: 'var(--text2)', fontSize: '0.97rem', lineHeight: 1.85, marginBottom: 32, maxWidth: 820 }}>
            <strong style={{ color: 'var(--text)' }}>YatrapilotAi</strong> is an agentic travel chat assistant that helps users plan trips, find destinations, manage bookings, and answer travel questions.
            It combines a React frontend with a Python FastAPI backend and a Llama model to provide intelligent, travel-oriented guidance.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['React', 'Python', 'FastAPI', 'Llama', 'Agentic AI', 'Chat'].map((t, index) => (
                <span key={index} className="tag">{t}</span> // BUG: Array index as key
              ))}
            </div>
          </div>
        </motion.div>

        <p style={{ marginTop: 10, fontSize: 12, color: 'var(--text3)' }}>
          You can also see my projects on GitHub
        </p>
      </div>
    </section>
  )
}
