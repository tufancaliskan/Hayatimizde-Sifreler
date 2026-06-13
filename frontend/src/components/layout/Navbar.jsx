import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/araclar', label: 'Oyunlar' },
]

const navClass = ({ isActive }) =>
  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 sm:text-base ${
    isActive
      ? 'bg-brand-mid text-brand-cream border border-brand-light/50'
      : 'text-brand-light hover:text-brand-cream hover:bg-brand-mid/40'
  }`

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-mid/60 bg-brand-dark/95 backdrop-blur-md">
      <nav className="page-container flex flex-wrap items-center justify-between gap-4 overflow-visible py-4">
        <NavLink
          to="/"
          className="-ml-1 block shrink-0 transition opacity-90 hover:opacity-100 sm:-ml-2"
        >
          <img
            src="/favicon.svg"
            alt="Hayatımızdaki şifreler"
            className="h-10 w-10 origin-left scale-[1.35] sm:h-11 sm:w-11 sm:scale-[1.4]"
          />
        </NavLink>

        <ul className="flex flex-wrap justify-end gap-1 sm:gap-2">
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={navClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
