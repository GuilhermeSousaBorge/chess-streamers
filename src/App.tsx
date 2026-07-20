import { useState, useEffect, useCallback } from 'react'
import { getStreamers, type Streamer } from './services/api'
import SearchBar from './components/SearchBar'
import StreamerGrid from './components/StreamerGrid'
import Spinner from './components/Spinner'
import ErrorMessage from './components/ErrorMessage'
import './App.css'

const App = () => {
  const [streamers, setStreamers] = useState<Streamer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const fetchStreamers = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getStreamers()
      setStreamers(data)
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro inesperado ao carregar streamers'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStreamers()
  }, [fetchStreamers])

  const sorted = [...streamers].sort((a, b) => {
    if (a.is_live === b.is_live) return 0
    return a.is_live ? -1 : 1
  })

  const filtered = sorted.filter((s) =>
    s.username.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <main>
      {loading && <Spinner />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={fetchStreamers} />
      )}

      {!loading && !error && (
        <>
          <SearchBar value={search} onChange={setSearch} />
          <StreamerGrid streamers={filtered} />
        </>
      )}
    </main>
  )
}

export default App
