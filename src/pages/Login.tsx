import { useState } from 'react'
import { api } from '../lib/api'
import { Input, Button } from '../components'

export default function Login() {
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data } = await api.post('/login', { senha })
      localStorage.setItem('api_token', data.token)
      window.location.href = '/painel-controle'
    } catch {
      setError('Senha inválida')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-dark via-primary to-secondary">
      <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl p-12 w-full max-w-md border border-gray-100">
        <div className="flex flex-col items-center gap-3 mb-8">
          <img
            src="/src/assets/logoPrincipalRedondo.png"
            alt="Habilitado Via 240"
            className="w-24 h-24 object-cover rounded-full bg-transparent drop-shadow-md mb-md"
          />
          <h1 className="text-3xl font-bold text-primary-dark tracking-tight">
            Treinamento para
          </h1>
          <h1 className="text-3xl font-bold text-primary-dark tracking-tight">
            Habilitados
          </h1>
          <h1 className="text-3xl font-bold text-primary-dark tracking-tight">via 240</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input
            label="Senha"
            type="password"
            placeholder="Digite a senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={loading || !senha}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>

          {error && (
            <p className="text-red-600 text-center text-sm font-medium">
              {error}
            </p>
          )}
        </form>

        <p className="text-center text-xs text-gray-500 mt-8">
          © {new Date().getFullYear()} Habilitado Via 240 — Todos os direitos reservados
        </p>
      </div>
    </div>
  )
}
