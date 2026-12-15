import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import RequestState from './components/RequestState'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { DummyJsonResponse, Product } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) throw new Error('Product request failed')
        const data: DummyJsonResponse = await response.json()
        setProducts(data.products)
      } catch {
        setError('Unable to load products')
      } finally {
        setLoading(false)
      }
    }
    void fetchProducts()
  }, [])

  function toggleFavorite(product: Product) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(product.id)
        ? currentIds.filter((id) => id !== product.id)
        : [...currentIds, product.id],
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <a href="/" className="text-xl font-black tracking-tight text-slate-950">Product<span className="text-indigo-600">Shelf</span></a>
          <Navigation favoritesCount={favoriteIds.length} />
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <RequestState loading={loading} error={error} />
        {!loading && !error && (
          <Routes>
            <Route path="/" element={<CatalogPage products={products} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />} />
            <Route path="/favorites" element={<FavoritesPage products={products} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />} />
            <Route path="/products/:id" element={<ProductPage products={products} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 text-sm text-slate-500 sm:px-6 lg:px-8">ProductShelf · React + TypeScript</div>
      </footer>
    </div>
  )
}