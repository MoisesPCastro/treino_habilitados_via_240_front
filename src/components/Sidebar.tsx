import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { APP_LABELS } from '../constants/labels'
import { Button } from './Button'

const links = [
  { to: '/painel-controle', label: APP_LABELS.PAINEL_CONTROLE },
  { to: '/alunos', label: APP_LABELS.ALUNOS },
  { to: '/aulas', label: APP_LABELS.AULAS },
  { to: '/pagamentos', label: APP_LABELS.PAGAMENTOS },
  { to: '/diploma', label: APP_LABELS.GERAR_DIPLOMA },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen bg-gray-800 border-r border-gray-700 flex flex-col justify-between p-4">
      <div className="flex flex-col w-full">
        <div className="flex items-center space-x-3 mb-8 border-b border-gray-700 pb-4">
          <img
            src="/src/assets/logoPrincipalRedondo.png"
            alt="Habilitado Via 240"
            className="w-14 h-14 object-cover rounded-full bg-transparent"
          />
          <span className="text-xl font-bold text-white tracking-wider">
            HABILITADOS
          </span>
        </div>

        <nav className="flex flex-col gap-2 w-full">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={clsx(
                'px-4 py-3 rounded-lg font-medium transition text-left text-bse',
                location.pathname === link.to
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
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
        className="w-full bg-red-400 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition"
      >
        {APP_LABELS.BUTTON_SAIR}
      </Button>
    </aside>
  )
}