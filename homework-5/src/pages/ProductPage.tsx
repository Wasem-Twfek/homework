import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'

interface ProductPageProps { products: Product[]; favoriteIds: number[]; onToggleFavorite: (product: Product) => void }

export default function ProductPage({ products, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id) && Number.isInteger(Number(id)))

  if (!product) return (
    <section className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Product not found</h1>
      <p className="mt-2 text-slate-600">This product does not exist in the loaded catalog.</p>
      <Link to="/" className="mt-5 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">Back to catalog</Link>
    </section>
  )

  const isFavorite = favoriteIds.includes(product.id)
  return (
    <section className="mx-auto max-w-3xl">
      <Link to="/" className="mb-6 inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900">← Back to catalog</Link>
      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">{product.category}</span>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">{product.title}</h1>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <span className="text-2xl font-bold tabular-nums text-slate-900">{product.price}</span>
          <button type="button" onClick={() => onToggleFavorite(product)} aria-pressed={isFavorite}
            className={`rounded-xl px-5 py-3 font-semibold transition ${isFavorite ? 'bg-rose-50 text-rose-700 hover:bg-rose-100' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
            {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          </button>
        </div>
      </article>
    </section>
  )
}