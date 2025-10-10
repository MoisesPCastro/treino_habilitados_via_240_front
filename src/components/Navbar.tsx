
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/alunos', label: 'Alunos' },
  { to: '/aulas/hoje', label: 'Aulas' },
  { to: '/pagamentos', label: 'Pagamentos' },
]

export function Navbar() {
  return (
    <header className="w-full bg-primary text-white flex items-center justify-between px-6 py-3 shadow-md">
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg tracking-wide">🚘 Habilitado Via 240</span>
      </div>

      <nav className="flex items-center gap-4">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `text-sm font-medium hover:underline ${
                isActive ? 'text-yellow-300' : 'text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
        <button
          onClick={() => {
            localStorage.clear()
            window.location.href = '/'
          }}
          className="text-sm hover:underline"
        >
          Sair
        </button>
      </nav>
    </header>
  )
}
