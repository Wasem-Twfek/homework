import { useCallback, useEffect, useMemo, useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
import type { StudyNote } from './types'

const API = '/api/items'

function isStudyNote(value: unknown): value is StudyNote {
  if (!value || typeof value !== 'object') return false
  const note = value as Record<string, unknown>
  return ['id', 'title', 'subject', 'content', 'createdAt'].every(key => typeof note[key] === 'string')
    && Number.isFinite(Date.parse(note.createdAt as string))
}

async function requestItems(init?: RequestInit): Promise<Response> {
  try {
    return await fetch(API, init)
  } catch {
    throw new Error('Cannot connect to the API. Check that NestJS is running on port 3000, then try again.')
  }
}

export default function App() {
  const [notes, setNotes] = useState<StudyNote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('All subjects')

  const loadNotes = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const response = await requestItems()
      if (!response.ok) throw new Error(`The server returned HTTP ${response.status}.`)
      const data: unknown = await response.json()
      if (!Array.isArray(data) || !data.every(isStudyNote)) throw new Error('The server returned an unexpected response.')
      setNotes(data)
    } catch (cause) {
      setError(cause instanceof Error ? `${cause.message} Check that the NestJS server is running on port 3000.` : 'Network error. Check that the NestJS server is running.')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { void loadNotes() }, [loadNotes])

  async function createNote(input: { title: string; subject: string; content: string }) {
    const response = await requestItems({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) })
    if (!response.ok) {
      let message = `Unable to save note (HTTP ${response.status}). Please try again.`
      try { const body: { message?: string | string[] } = await response.json(); if (body.message) message = Array.isArray(body.message) ? body.message.join(' ') : body.message } catch { /* Keep the HTTP message when the body is not JSON. */ }
      throw new Error(message)
    }
    let created: unknown
    try { created = await response.json() } catch { throw new Error('The server returned an unreadable response. Reload the library before retrying.') }
    if (!isStudyNote(created)) throw new Error('The server returned an invalid note. Reload the library before retrying.')
    setNotes(current => [created, ...current])
    // A previous GET may have failed while the server was offline.
    // Reload its authoritative collection once a POST proves it is reachable.
    if (error) await loadNotes()
  }

  const totalSubjects = useMemo(() => new Set(notes.map(note => note.subject)).size, [notes])

  return <div className="app-shell"><header className="topbar"><a className="brand" href="#top"><span className="brand-mark">S</span> study<span>stack</span></a><div className="topbar-right"><span className="status-dot"/> API collection <span className="topbar-divider"/> <span className="avatar">W</span></div></header>
    <main id="top" className="content"><section className="hero"><div className="hero-copy"><div className="eyebrow">A CALMER WAY TO LEARN</div><h1>Your ideas,<br/><em>beautifully</em> organized.</h1><p>A personal space for the concepts, lessons, and little discoveries worth keeping.</p><div className="hero-stats"><div><strong>{notes.length.toString().padStart(2, '0')}</strong><span>NOTES SAVED</span></div><div className="stat-separator"/><div><strong>{totalSubjects.toString().padStart(2, '0')}</strong><span>SUBJECTS</span></div></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="floating-card card-back"><span>✳</span><small>IDEAS IN PROGRESS</small></div><div className="floating-card card-front"><div className="mini-line short"/><div className="mini-line"/><div className="mini-line medium"/><div className="mini-chip">KEEP GROWING ↗</div></div><div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div></div></section>
    <section className="workspace"><div className="form-column"><NoteForm onCreate={createNote} disabled={loading}/><div className="tip-card"><span>✦</span><p><strong>A small reminder</strong><br/>Consistency beats intensity. One idea at a time.</p></div></div><div className="list-column">{loading ? <div className="request-state" role="status"><div className="spinner" aria-hidden="true"/><h3>Gathering your notes…</h3><p>Connecting to your personal library.</p></div> : error ? <div className="request-state error-state"><div className="error-icon" aria-hidden="true">!</div><h3>Couldn’t reach your library</h3><p role="alert">{error}</p><button type="button" className="secondary-button" onClick={() => void loadNotes()}>Try again</button></div> : <NoteList notes={notes} query={query} onQueryChange={setQuery} subject={subject} onSubjectChange={setSubject}/>}</div></section>
    </main><footer><span>STUDYSTACK © 2026</span><span>MADE FOR CURIOUS MINDS <b>✳</b></span></footer></div>
}
