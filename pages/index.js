import { useState, useRef } from 'react'
import Head from 'next/head'

const EXAMPLES = [
  { label: '🎓 Student Management', prompt: 'Create API for student management with courses, grades and enrollment' },
  { label: '🛒 E-Commerce', prompt: 'Create API for e-commerce with products, orders, cart and users' },
  { label: '📝 Blog Platform', prompt: 'Create API for blog with posts, comments, tags and authors' },
  { label: '🏥 Healthcare', prompt: 'Create API for hospital with patients, doctors and appointments' },
  { label: '📦 Inventory', prompt: 'Create API for inventory management with products, warehouses and stock' },
  { label: '💬 Chat App', prompt: 'Create API for real-time chat app with rooms, messages and users' },
]

const METHOD_COLORS = {
  GET:    { bg: '#d1fae5', color: '#065f46' },
  POST:   { bg: '#dbeafe', color: '#1e40af' },
  PUT:    { bg: '#fef3c7', color: '#92400e' },
  DELETE: { bg: '#fee2e2', color: '#991b1b' },
  PATCH:  { bg: '#ede9fe', color: '#5b21b6' },
}

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState('endpoints')
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])
  const [openEps, setOpenEps] = useState({})
  const [copied, setCopied] = useState('')
  const [status, setStatus] = useState('Ready — describe your API and click Generate')
  const textareaRef = useRef(null)

  async function generate() {
    const p = prompt.trim()
    if (!p) { textareaRef.current?.focus(); return }
    setLoading(true)
    setError('')
    setData(null)
    setOpenEps({})
    setStatus('Calling Groq AI...')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: p }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Generation failed')
      setData(json.data)
      setActiveTab('endpoints')
      setStatus(`Generated: ${json.data.title || 'Your API'}`)
      setHistory(h => [{ label: p.length > 45 ? p.slice(0,45)+'…' : p, prompt: p }, ...h].slice(0, 6))
    } catch (err) {
      setError(err.message)
      setStatus('Error')
    }
    setLoading(false)
  }

  function copyText(text, key) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(''), 1500)
    })
  }

  const tabs = [
    { key: 'endpoints', label: '◈ Endpoints' },
    { key: 'schema',    label: '◫ DB Schema' },
    { key: 'json',      label: '{ } Sample JSON' },
    { key: 'backend',   label: '⌥ Backend Code' },
  ]

  return (
    <>
      <Head>
        <title>APIForge — AI API Builder</title>
        <meta name="description" content="Generate REST APIs instantly with AI" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </Head>

      <div style={s.app}>
        {/* TOP BAR */}
        <header style={s.topbar}>
          <div style={s.logo}>
            <div style={s.logoBox}>⚡</div>
            <span style={s.logoText}>APIForge</span>
            <span style={s.logoBadge}>AI-Powered</span>
          </div>
          <div style={s.topRight}>
            <span style={s.topLabel}>Powered by Groq + LLaMA 3</span>
            <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" style={s.topLink}>Get Free API Key →</a>
          </div>
        </header>

        <div style={s.main}>
          {/* LEFT PANEL */}
          <aside style={s.left}>
            <div style={s.leftSec}>
              <div style={s.secLabel}>Describe your API</div>
              <textarea
                ref={textareaRef}
                style={s.textarea}
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') generate() }}
                placeholder={"e.g. Create API for student data with courses and grades\n\nCtrl+Enter to generate"}
                rows={5}
              />
              <button style={{ ...s.genBtn, opacity: loading ? 0.6 : 1 }} onClick={generate} disabled={loading}>
                {loading ? '⏳ Generating...' : '⚡ Generate API'}
              </button>
            </div>

            <div style={s.leftSec}>
              <div style={s.secLabel}>Quick Examples</div>
              {EXAMPLES.map(ex => (
                <button key={ex.label} style={s.chip} onClick={() => setPrompt(ex.prompt)}>
                  {ex.label}
                </button>
              ))}
            </div>

            {history.length > 0 && (
              <div style={{ ...s.leftSec, borderBottom: 'none', flex: 1 }}>
                <div style={s.secLabel}>Recent</div>
                {history.map((h, i) => (
                  <div key={i} style={s.histItem} onClick={() => setPrompt(h.prompt)}>
                    <div style={s.histDot} />
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text2)' }}>{h.label}</span>
                  </div>
                ))}
              </div>
            )}
          </aside>

          {/* RIGHT PANEL */}
          <main style={s.right}>
            <div style={s.tabs}>
              {tabs.map(t => (
                <button key={t.key} style={{ ...s.tab, ...(activeTab === t.key ? s.tabActive : {}) }}
                  onClick={() => setActiveTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>

            <div style={s.output}>
              {/* LOADING */}
              {loading && (
                <div style={s.center}>
                  <div style={s.spinner} />
                  <div style={{ fontSize: 14, color: 'var(--text2)', marginTop: 14 }}>Groq is designing your API...</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 6 }}>Usually takes 3-5 seconds</div>
                </div>
              )}

              {/* ERROR */}
              {!loading && error && (
                <div style={{ padding: 24 }}>
                  <div style={s.errorBox}><b>Error:</b> {error}</div>
                </div>
              )}

              {/* PLACEHOLDER */}
              {!loading && !error && !data && (
                <div style={s.center}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>⚡</div>
                  <div style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 4 }}>Describe your API to get started</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 24, fontFamily: 'var(--font-mono)' }}>Ctrl+Enter to generate</div>
                  <div style={s.phGrid}>
                    {[['Endpoints','GET /users\nPOST /users\nDELETE /:id'],['DB Schema','CREATE TABLE\nusers (id INT,\nname VARCHAR)'],['Sample JSON','{"id":1,\n"name":"Alice",\n"role":"admin"}'],['Backend','Express routes\ncontrollers &\nmiddleware']].map(([t,b]) => (
                      <div key={t} style={s.phCard}>
                        <div style={s.phCardT}>{t}</div>
                        <div style={s.phCardB}>{b}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DATA */}
              {!loading && !error && data && (
                <>
                  {activeTab === 'endpoints' && (
                    <div>
                      <div style={s.sectionTitle}>REST Endpoints — {data.endpoints?.length || 0} routes · Base: {data.baseUrl || '/api/v1'}</div>
                      {(data.endpoints || []).map((ep, i) => {
                        const mc = METHOD_COLORS[ep.method] || { bg: '#e5e7eb', color: '#374151' }
                        return (
                          <div key={i} style={s.epCard}>
                            <div style={s.epHead} onClick={() => setOpenEps(o => ({ ...o, [i]: !o[i] }))}>
                              <span style={{ ...s.methodBadge, background: mc.bg, color: mc.color }}>{ep.method}</span>
                              <span style={s.epPath}>{ep.path}</span>
                              <span style={s.epDesc}>{ep.description}</span>
                              <span style={{ color: 'var(--text3)', fontSize: 11, marginLeft: 8 }}>{openEps[i] ? '▾' : '▸'}</span>
                            </div>
                            {openEps[i] && (
                              <div style={s.epBody}>
                                {ep.requestBody && <><b style={{ color: 'var(--text2)' }}>Request Body:</b>{'\n'}{ep.requestBody}{'\n\n'}</>}
                                <b style={{ color: 'var(--text2)' }}>Response:</b>{'\n'}{ep.responseBody}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {activeTab === 'schema' && (
                    <div>
                      <div style={s.sectionTitle}>Database Schema — SQL</div>
                      <CodeBlock lang="SQL" code={data.schema || ''} id="schema" copied={copied} onCopy={copyText} />
                    </div>
                  )}

                  {activeTab === 'json' && (
                    <div>
                      <div style={s.sectionTitle}>Sample JSON Payload</div>
                      <CodeBlock lang="JSON" code={data.sampleJSON || ''} id="json" copied={copied} onCopy={copyText} />
                    </div>
                  )}

                  {activeTab === 'backend' && (
                    <div>
                      <div style={s.sectionTitle}>Backend Skeleton — Node.js + Express</div>
                      <CodeBlock lang="JavaScript" code={data.backendCode || ''} id="backend" copied={copied} onCopy={copyText} />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* STATUS BAR */}
            <div style={s.statusBar}>
              <div style={{ ...s.statusDot, background: error ? '#ef4444' : '#10b981' }} />
              <span style={s.statusText}>{status}</span>
              {data && <span style={s.statusRight}>{data.endpoints?.length} endpoints generated</span>}
            </div>
          </main>
        </div>
      </div>
    </>
  )
}

function CodeBlock({ lang, code, id, copied, onCopy }) {
  return (
    <div style={cb.wrap}>
      <div style={cb.head}>
        <span style={cb.lang}>{lang}</span>
        <button style={cb.copyBtn} onClick={() => onCopy(code, id)}>
          {copied === id ? '✓ copied!' : 'copy'}
        </button>
      </div>
      <pre style={cb.body}><code>{code}</code></pre>
    </div>
  )
}

const cb = {
  wrap: { background: '#0d0d14', border: '0.5px solid rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden', marginBottom: 14 },
  head: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', borderBottom: '0.5px solid rgba(255,255,255,0.08)', background: '#111118' },
  lang: { fontSize: 10, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 },
  copyBtn: { fontSize: 11, color: 'var(--text2)', background: 'none', border: '0.5px solid rgba(255,255,255,0.12)', padding: '3px 10px', borderRadius: 4, cursor: 'pointer', fontFamily: 'inherit' },
  body: { padding: '14px 16px', fontSize: 12, fontFamily: 'var(--font-mono)', color: '#c4b5fd', whiteSpace: 'pre-wrap', lineHeight: 1.7, maxHeight: 420, overflowY: 'auto', overflowX: 'auto' },
}

const s = {
  app: { display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg)' },
  topbar: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 22px', borderBottom: '0.5px solid var(--border)', background: 'var(--bg2)', position: 'sticky', top: 0, zIndex: 10 },
  logo: { display: 'flex', alignItems: 'center', gap: 10 },
  logoBox: { width: 30, height: 30, background: 'linear-gradient(135deg,#5b21b6,#7c3aed)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 },
  logoText: { fontSize: 16, fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.3px' },
  logoBadge: { fontSize: 10, background: 'rgba(124,58,237,0.2)', color: '#a78bfa', padding: '2px 9px', borderRadius: 20, fontWeight: 500, border: '0.5px solid rgba(124,58,237,0.3)' },
  topRight: { display: 'flex', alignItems: 'center', gap: 16 },
  topLabel: { fontSize: 12, color: 'var(--text3)' },
  topLink: { fontSize: 12, color: '#a78bfa', textDecoration: 'none', border: '0.5px solid rgba(124,58,237,0.3)', padding: '4px 10px', borderRadius: 6 },
  main: { display: 'grid', gridTemplateColumns: '320px 1fr', flex: 1, minHeight: 0 },
  left: { borderRight: '0.5px solid var(--border)', background: 'var(--bg2)', display: 'flex', flexDirection: 'column', overflowY: 'auto' },
  leftSec: { padding: '16px 16px', borderBottom: '0.5px solid var(--border)' },
  secLabel: { fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 10, fontWeight: 500 },
  textarea: { width: '100%', minHeight: 100, padding: '10px 12px', fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text)', background: 'var(--bg3)', border: '0.5px solid var(--border2)', borderRadius: 8, resize: 'vertical', lineHeight: 1.6, outline: 'none' },
  genBtn: { marginTop: 10, width: '100%', padding: '10px 0', fontSize: 13, fontWeight: 600, background: 'linear-gradient(135deg,#5b21b6,#7c3aed)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', letterSpacing: 0.3 },
  chip: { display: 'block', width: '100%', padding: '8px 11px', fontSize: 12, fontFamily: 'inherit', color: 'var(--text2)', background: 'var(--bg3)', border: '0.5px solid var(--border)', borderRadius: 7, cursor: 'pointer', textAlign: 'left', marginBottom: 6 },
  histItem: { display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderRadius: 6, cursor: 'pointer', marginBottom: 3 },
  histDot: { width: 5, height: 5, borderRadius: '50%', background: '#7c3aed', flexShrink: 0 },
  right: { display: 'flex', flexDirection: 'column', background: 'var(--bg)', minHeight: 0 },
  tabs: { display: 'flex', borderBottom: '0.5px solid var(--border)', padding: '0 16px', background: 'var(--bg2)', gap: 0 },
  tab: { padding: '11px 14px', fontSize: 12, color: 'var(--text3)', cursor: 'pointer', border: 'none', background: 'none', borderBottom: '2px solid transparent', fontFamily: 'inherit', transition: 'all 0.15s' },
  tabActive: { color: '#a78bfa', borderBottomColor: '#7c3aed', fontWeight: 500 },
  output: { flex: 1, padding: 20, overflowY: 'auto' },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 380 },
  phGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, maxWidth: 360, width: '100%' },
  phCard: { padding: 14, border: '0.5px solid var(--border)', borderRadius: 9, background: 'var(--bg2)' },
  phCardT: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--text3)', marginBottom: 5, fontWeight: 500 },
  phCardB: { fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', lineHeight: 1.7, whiteSpace: 'pre' },
  spinner: { width: 30, height: 30, border: '2px solid var(--border2)', borderTopColor: '#7c3aed', borderRadius: '50%', animation: 'spin 0.7s linear infinite' },
  sectionTitle: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text3)', fontWeight: 500, marginBottom: 12, paddingBottom: 8, borderBottom: '0.5px solid var(--border)' },
  epCard: { border: '0.5px solid var(--border)', borderRadius: 8, marginBottom: 7, overflow: 'hidden' },
  epHead: { display: 'flex', alignItems: 'center', gap: 9, padding: '9px 13px', cursor: 'pointer', background: 'var(--bg2)' },
  methodBadge: { fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 4, minWidth: 50, textAlign: 'center', fontFamily: 'var(--font-mono)' },
  epPath: { fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--text)' },
  epDesc: { fontSize: 11, color: 'var(--text3)', marginLeft: 'auto' },
  epBody: { padding: '11px 14px', borderTop: '0.5px solid var(--border)', fontSize: 12, fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap', color: '#94a3b8', lineHeight: 1.7, background: 'var(--bg)' },
  errorBox: { background: 'rgba(239,68,68,0.1)', border: '0.5px solid rgba(239,68,68,0.3)', borderRadius: 8, padding: '14px 16px', fontSize: 13, color: '#fca5a5', lineHeight: 1.6 },
  statusBar: { padding: '8px 18px', borderTop: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg2)' },
  statusDot: { width: 6, height: 6, borderRadius: '50%' },
  statusText: { fontSize: 11, color: 'var(--text3)' },
  statusRight: { marginLeft: 'auto', fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' },
}
