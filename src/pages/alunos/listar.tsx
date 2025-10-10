// src/pages/alunos/List.tsx
import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { Button, Input } from '../../components'

export default function Alunos() {
  const [alunos, setAlunos] = useState<any[]>([])

  useEffect(() => {
    api.get('/alunos').then(res => setAlunos(res.data))
  }, [])

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Alunos</h1>

      <div className="flex gap-2 mb-4">
        <Input placeholder="Nome" />
        <Button>Cadastrar</Button>
      </div>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-2 py-1">Nome</th>
            <th className="border px-2 py-1">CNH</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((a) => (
            <tr key={a.id}>
              <td className="border px-2 py-1">{a.nome}</td>
              <td className="border px-2 py-1">{a.categoriaCnh}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
