import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import type { JSX } from 'react'

import Login from './pages/Login'
import PainelControle from './pages/PainelControle'
import Aulas from './pages/aulas/Listar'
import Pagamentos from './pages/pagamentos/Listar'

import { Layout } from './components/Layout'
import Alunos from './pages/alunos/Listar'
import CrearAulas from './pages/aulas/Cadastrar'
import CriarAlunos from './pages/alunos/Cadastrar'
import CadastrarPagamento from './pages/pagamentos/Cadastrar'
import GerarDiploma from './pages/GerarDiploma'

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
          <Route path="painel-controle" element={<PainelControle />} />
          <Route path="aulas" element={<Aulas />} />
          <Route path="/criar/aulas" element={<CrearAulas />} />
          <Route path="alunos" element={<Alunos />} />
          <Route path="/criar/alunos" element={<CriarAlunos />} />
          <Route path="/pagamentos" element={<Pagamentos />} />
          <Route path="/criar/pagamentos" element={<CadastrarPagamento />} />
          <Route path="/diploma" element={<GerarDiploma />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
