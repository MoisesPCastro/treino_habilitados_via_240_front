import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Button } from './Button'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/aulas/hoje', label: 'Aulas de Hoje' },
  { to: '/alunos', label: 'Alunos' },
  { to: '/pagamentos', label: 'Pagamentos' },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen bg-background border-r border-gray-200 flex flex-col items-center p-md justify-between">
      <div className="flex flex-col items-center w-full">
        <img
          src="/src/assets/logoPrincipalRedondo.png"
          alt="Habilitado Via 240"
          className="w-24 h-24 object-cover rounded-full bg-transparent drop-shadow-md mb-md"
        />

        <nav className="flex flex-col gap-1 w-full">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={clsx(
                'px-md py-sm rounded-md font-medium transition text-center',
                location.pathname === link.to
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-neutral hover:bg-primary-light hover:text-white'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <Button
        onClick={() => {
          localStorage.clear()
          window.location.href = '/'
        }}
        className="w-full bg-[#7295dfff] text-white font-semibold py-2 rounded-md hover:bg-blue-600 transition"
      >
        Sair
      </Button>
    </aside>  
  )
}
  