import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import type { JSX } from 'react'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Aulas from './pages/aulas/Aulas'
import Pagamentos from './pages/pagamentos/List'

import { Layout } from './components/Layout'
import Alunos from './pages/alunos/listar'
import CrearAulas from './pages/aulas/CriarAulas'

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
          <Route path="aulas" element={<Aulas />} />
          <Route path="/crear/aulas" element={<CrearAulas />} />
          <Route path="alunos" element={<Alunos />} />
          <Route path="pagamentos" element={<Pagamentos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
