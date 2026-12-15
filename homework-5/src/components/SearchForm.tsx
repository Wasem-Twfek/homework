import { useState, type FormEvent } from 'react'

interface SearchFormProps { onSearch: (query: string) => void }

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedQuery = query.trim()
    if (!normalizedQuery) {
      setError('Enter the product name')
      return
    }
    if (normalizedQuery.length < 2) {
      setError('Enter at least 2 characters')
      return
    }
    setError('')
    onSearch(normalizedQuery)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label htmlFor="product-search" className="mb-2 block text-sm font-medium text-slate-700">Search products</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="product-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          placeholder="Enter a product name..."
          className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          aria-invalid={Boolean(error)} aria-describedby={error ? 'search-error' : undefined} />
        <button type="submit" className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200">Search</button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-rose-600">{error}</p>}
    </form>
  )
}