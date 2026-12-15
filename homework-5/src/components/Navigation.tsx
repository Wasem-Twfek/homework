import { NavLink } from 'react-router-dom'

interface NavigationProps { favoritesCount: number }

export default function Navigation({ favoritesCount }: NavigationProps) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`

  return (
    <nav aria-label="Main navigation" className="flex items-center gap-2">
      <NavLink to="/" end className={linkClass}>Catalog</NavLink>
      <NavLink to="/favorites" className={linkClass}>Favorites <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 tabular-nums">{favoritesCount}</span></NavLink>
    </nav>
  )
}