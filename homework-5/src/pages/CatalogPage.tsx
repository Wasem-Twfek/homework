import { useMemo, useState } from 'react'
import type { Product } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'

interface CatalogPageProps { products: Product[]; favoriteIds: number[]; onToggleFavorite: (product: Product) => void }

export default function CatalogPage({ products, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const filteredProducts = useMemo(() => products.filter((product) => product.title.toLowerCase().includes(searchQuery.toLowerCase())), [products, searchQuery])

  return (
    <section>
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Discover your next favorite</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Product catalog</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Browse the collection, search by product name, and save items to your favorites.</p>
      </div>
      <div className="mb-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"><SearchForm onSearch={setSearchQuery} /></div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900">{searchQuery ? 'Search results' : 'All products'}</h2>
        <p className="text-sm text-slate-500">{filteredProducts.length} products</p>
      </div>
      {filteredProducts.length > 0
        ? <ProductList products={filteredProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
        : <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center text-slate-600">Nothing found</div>}
    </section>
  )
}