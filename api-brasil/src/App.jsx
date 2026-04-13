import { useState } from 'react'
import './App.css'

function App() {
  const [feriados, setFeriados] = useState([])
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState(null)

  async function buscarFeriados() {
    setLoading(true)
    setErro(null)
    setFeriados([])

    try {
      const response = await fetch('https://brasilapi.com.br/api/feriados/v1/2026')

      if (!response.ok) {
        throw new Error('Erro ao buscar dados da API')
      }

      const data = await response.json()
      setFeriados(data)

    } catch (error) {
      setErro(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>📅 Consulta de Feriados - Brasil 2026</h1>

      <section className="explicacao">
        <h2>📡 Cliente-Servidor</h2>
        <p>
          O modelo cliente-servidor é quando uma aplicação (cliente)
          faz uma requisição para um servidor através da internet.
          O servidor processa essa requisição e retorna uma resposta,
          geralmente em formato JSON.
        </p>
      </section>

      <button onClick={buscarFeriados} disabled={loading}>
        {loading ? 'Carregando...' : 'Buscar Feriados'}
      </button>

      {/* ERRO */}
      {erro && <p className="erro">❌ {erro}</p>}

      {/* MENSAGEM INICIAL */}
      {!loading && feriados.length === 0 && !erro && (
        <p>Clique no botão para carregar os feriados.</p>
      )}

      {/* DADOS */}
      <div className="lista">
        {feriados.map((feriado, index) => (
          <div key={index} className="card">
            <p><strong>📅 Data:</strong> {feriado.date}</p>
            <p><strong>🎉 Nome:</strong> {feriado.name}</p>
            <p><strong>📌 Tipo:</strong> {feriado.type}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App