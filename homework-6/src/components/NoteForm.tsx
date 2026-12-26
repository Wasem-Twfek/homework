import { useRef, useState, type FormEvent } from 'react'

interface NoteFormProps { onCreate: (note: { title: string; subject: string; content: string }) => Promise<void>; disabled: boolean }

export default function NoteForm({ onCreate, disabled }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Computer Science')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [invalid, setInvalid] = useState({ title: false, subject: false, content: false })
  const [submitting, setSubmitting] = useState(false)
  const titleRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLSelectElement>(null)
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const inFlight = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (disabled || inFlight.current) return
    setSuccess('')
    const failures = { title: !title.trim(), subject: !subject.trim(), content: !content.trim() }
    setInvalid(failures)
    if (Object.values(failures).some(Boolean)) {
      setError('Please complete the title, subject, and note fields.')
      if (failures.title) titleRef.current?.focus()
      else if (failures.subject) subjectRef.current?.focus()
      else contentRef.current?.focus()
      return
    }
    setError('')
    inFlight.current = true
    setSubmitting(true)
    try {
      await onCreate({ title: title.trim(), subject: subject.trim(), content: content.trim() })
      setTitle(''); setContent('')
      setSuccess('Note saved successfully.')
    } catch (cause) {
      // Preserve the draft on failure so the user can retry.
      setError(cause instanceof Error ? cause.message : 'Could not save your note. Please try again.')
    } finally {
      inFlight.current = false
      setSubmitting(false)
    }
  }

  return <form className="note-form" onSubmit={submit} aria-labelledby="note-form-title" aria-busy={submitting}>
    <div className="section-kicker">ADD TO YOUR LIBRARY</div>
    <h2 id="note-form-title">Capture a new idea</h2>
    <label>Note title<input ref={titleRef} value={title} onChange={e => { setTitle(e.target.value); setInvalid(current => ({ ...current, title: false })) }} placeholder="e.g. React state explained" maxLength={100} disabled={submitting} aria-required="true" aria-invalid={invalid.title} aria-describedby={invalid.title ? 'note-error' : undefined}/></label>
    <label>Subject<select ref={subjectRef} value={subject} onChange={e => { setSubject(e.target.value); setInvalid(current => ({ ...current, subject: false })) }} disabled={submitting} aria-required="true" aria-invalid={invalid.subject} aria-describedby={invalid.subject ? 'note-error' : undefined}><option>Computer Science</option><option>Mathematics</option><option>Machine Learning</option><option>Software Engineering</option><option>Languages</option><option>Other</option></select></label>
    <label>Your note<textarea ref={contentRef} value={content} onChange={e => { setContent(e.target.value); setInvalid(current => ({ ...current, content: false })) }} placeholder="Write the key idea you want to remember…" rows={4} maxLength={2000} disabled={submitting} aria-required="true" aria-invalid={invalid.content} aria-describedby={invalid.content ? 'note-error' : undefined}/></label>
    {error && <p id="note-error" className="form-error" role="alert">{error}</p>}
    <button type="submit" className="primary-button" disabled={disabled || submitting}>{submitting ? 'Saving…' : '＋ Save note'}</button>
    <p className="form-success" role="status">{success}</p>
    <p className="form-hint">Notes stay available while the API process is running.</p>
  </form>
}
