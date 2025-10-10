import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function Layout() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar com fundo escuro */}
      <Sidebar />
      
      {/* Conteúdo principal com fundo de padrão (pode ser ajustado) */}
      {/* O padrão do Tailwind para fundo cinza claro/escuro é o 'bg-gray-100' ou 'bg-gray-900' */}
      <main className="flex-1 overflow-y-auto bg-gray-100"> 
        {/* A div principal no seu APP.jsx já garante que o conteúdo será renderizado aqui */}
        <div className="p-8">
            <Outlet />
        </div>
      </main>
    </div>
  )
}