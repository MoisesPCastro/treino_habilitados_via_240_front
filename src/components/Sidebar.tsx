import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { APP_LABELS } from '../constants/labels'
import { Button } from './Button'
import { FaChartBar, FaBook } from 'react-icons/fa';
import { MdPeople, MdPayment, MdVerified, MdExitToApp } from 'react-icons/md';

const links = [
  { to: '/painel-controle', label: APP_LABELS.PAINEL_CONTROLE, Icon: FaChartBar },
  { to: '/alunos', label: APP_LABELS.ALUNOS, Icon: MdPeople },
  { to: '/aulas', label: APP_LABELS.AULAS, Icon: FaBook },
  { to: '/pagamentos', label: APP_LABELS.PAGAMENTOS, Icon: MdPayment },
  { to: '/diploma', label: APP_LABELS.GERAR_DIPLOMA, Icon: MdVerified },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 h-screen bg-gray-950 border-r border-gray-900 flex flex-col justify-between p-6 shadow-2xl">
      <div className="flex flex-col w-full">
        <Link to="/painel-controle">
          <div className="flex flex-col items-center mb-8 border-b border-gray-800 pb-6">
            <img
              src="/src/assets/logoPrincipalRedondo.png"
              alt="Habilitado Via 240"
              className="w-16 h-16 object-cover rounded-full bg-transparent ring-4 ring-blue-500/50 mb-3 transition-transform hover:scale-105"
            />

            <span className="text-sm font-semibold text-gray-200 tracking-wider uppercase text-center">
              TREINAMENTOS PARA
            </span>
            <span className="text-lg font-extrabold text-blue-400 tracking-widest uppercase text-center mt-0.5">
              HABILITADOS
            </span>
          </div>
        </Link>

        <nav className="flex flex-col gap-3 w-full">
          {links.map((link) => {
            const Icon = link.Icon;
            const isActive = location.pathname === link.to;

            return (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'flex items-center space-x-3 px-4 py-3 rounded-xl font-medium text-md transition-all duration-200',

                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-blue-400'
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <Button
        onClick={() => {
          localStorage.clear()
          window.location.href = '/'
        }}
        className="w-full bg-transparent border border-red-500 text-red-500 font-semibold py-3 rounded-xl hover:bg-red-500 hover:text-white transition-all duration-200 flex items-center justify-center space-x-2"
      >
        <MdExitToApp className="w-5 h-5" />
        <span>{APP_LABELS.BUTTON_SAIR}</span>
      </Button>
    </aside>
  )
}