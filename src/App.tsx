import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import type { JSX } from 'react'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AulasHoje from './pages/Hoje'
import Pagamentos from './pages/pagamentos/List'

import { Layout } from './components/Layout'
import Alunos from './pages/alunos/listar'

function Protected({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('api_token')
  return token ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/"
          element={
            <Protected>
              <Layout />
            </Protected>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="aulas/hoje" element={<AulasHoje />} />
          <Route path="alunos" element={<Alunos />} />
          <Route path="pagamentos" element={<Pagamentos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
