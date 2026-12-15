import type { Product } from '../types'
import ProductList from '../components/ProductList'

interface FavoritesPageProps { products: Product[]; favoriteIds: number[]; onToggleFavorite: (product: Product) => void }

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))
  return (
    <section>
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">Your saved collection</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Favorites</h1>
        <p className="mt-2 text-slate-600">Your favorite products are kept while this app session is open.</p>
      </div>
      {favoriteProducts.length > 0
        ? <ProductList products={favoriteProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
        : <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center"><p className="text-lg font-semibold text-slate-800">Nothing in favorites yet.</p><p className="mt-2 text-slate-500">Go to the catalog and add a product you like.</p></div>}
    </section>
  )
}