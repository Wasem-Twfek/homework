import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (product: Product) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">{product.category}</span>
        <span className="text-lg font-bold tabular-nums text-slate-900">{product.price}</span>
      </div>
      <Link to={`/products/${product.id}`} className="mb-5 flex-1 text-lg font-semibold leading-snug text-slate-800 hover:text-indigo-700 focus:outline-none focus:underline">{product.title}</Link>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link to={`/products/${product.id}`} className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">View product →</Link>
        <button type="button" onClick={() => onToggleFavorite(product)} aria-pressed={isFavorite}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 ${isFavorite ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 focus:ring-rose-100' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-200'}`}>
          {isFavorite ? 'Remove favorite' : 'Add to favorites'}
        </button>
      </div>
    </article>
  )
}