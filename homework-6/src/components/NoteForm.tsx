import { useState, type FormEvent } from 'react'

interface NoteFormProps { onCreate: (note: { title: string; subject: string; content: string }) => Promise<void>; disabled: boolean }

export default function NoteForm({ onCreate, disabled }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Computer Science')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !subject.trim() || !content.trim()) {
      setError('Please complete the title, subject, and note fields.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await onCreate({ title: title.trim(), subject: subject.trim(), content: content.trim() })
      setTitle(''); setContent('')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save your note. Please try again.')
    } finally { setSubmitting(false) }
  }

  return <form className="note-form" onSubmit={submit}>
    <div className="section-kicker">ADD TO YOUR LIBRARY</div>
    <h2>Capture a new idea</h2>
    <label>Note title<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. React state explained" maxLength={100} /></label>
    <label>Subject<select value={subject} onChange={e => setSubject(e.target.value)}><option>Computer Science</option><option>Mathematics</option><option>Machine Learning</option><option>Software Engineering</option><option>Languages</option><option>Other</option></select></label>
    <label>Your note<textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write the key idea you want to remember…" rows={4} maxLength={2000} /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button" disabled={disabled || submitting}>{submitting ? 'Saving…' : '＋ Save note'}</button>
    <p className="form-hint">Notes stay available while the API process is running.</p>
  </form>
}
