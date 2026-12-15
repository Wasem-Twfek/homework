import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950">Route not found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">Go to catalog</Link>
    </section>
  )
}