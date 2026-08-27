import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [dataHora, setDataHora] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const carregarDados = async () => {
    try {
      setError('')
      const resposta = await fetch('/api/date')

      if (!resposta.ok) {
        throw new Error('Erro ao carregar a data e a hora')
      }

      const dados = await resposta.json()
      setDataHora(dados)
    } catch (err) {
      setError('Não foi possível carregar a data e a hora.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarDados()
    const intervalo = setInterval(carregarDados, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <main className="page-shell">
      <div className="clock-card">
        <div className="badge">API em tempo real</div>

        {loading ? (
          <p className="status">Carregando...</p>
        ) : error ? (
          <p className="status error">{error}</p>
        ) : (
          <>
            <div className="time-label">Hora atual</div>
            <div className="time-value">{dataHora?.time}</div>
            <div className="date-value">{dataHora?.date}</div>
            <div className="iso-value">{dataHora?.iso}</div>
          </>
        )}
      </div>
    </main>
  )
}

export default App
