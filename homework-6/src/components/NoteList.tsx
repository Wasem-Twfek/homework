import type { StudyNote } from '../types'

interface NoteListProps { notes: StudyNote[]; query: string; onQueryChange: (value: string) => void; subject: string; onSubjectChange: (value: string) => void }

export default function NoteList({ notes, query, onQueryChange, subject, onSubjectChange }: NoteListProps) {
  const subjects = [...new Set(notes.map(note => note.subject))].sort()
  const visible = notes.filter(note => {
    const matchesText = `${note.title} ${note.content} ${note.subject}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesText && (subject === 'All subjects' || note.subject === subject)
  })
  return <section className="library" aria-labelledby="library-title">
    <div className="library-heading"><div><div className="section-kicker">YOUR KNOWLEDGE BASE</div><h2 id="library-title">Recent notes <span className="count-pill">{notes.length}</span></h2></div><div className="filters"><input aria-label="Search notes" value={query} onChange={e => onQueryChange(e.target.value)} placeholder="⌕  Search notes"/><select aria-label="Filter by subject" value={subject} onChange={e => onSubjectChange(e.target.value)}><option>All subjects</option>{subjects.map(item => <option key={item}>{item}</option>)}</select></div></div>
    <p className="sr-only" role="status">{visible.length} of {notes.length} notes shown.</p>
    {visible.length === 0 ? <div className="empty-state"><div className="empty-icon" aria-hidden="true">⌕</div><h3>{notes.length ? 'No matching notes' : 'Your library is empty'}</h3><p>{notes.length ? 'Try another search or subject filter.' : 'Your first saved idea will appear here.'}</p></div> : <div className="note-grid">{visible.map(note => <article className="note-card" key={note.id}><div className="note-card-top"><span className="subject-tag">{note.subject}</span><time className="note-date" dateTime={note.createdAt}>{new Date(note.createdAt).toLocaleDateString()}</time></div><h3>{note.title}</h3><p>{note.content}</p><div className="note-card-footer"><span>STUDY NOTE</span><span>↗</span></div></article>)}</div>}
  </section>
}
