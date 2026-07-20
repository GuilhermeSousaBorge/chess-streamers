import type { Streamer } from '../services/api'
import StreamerCard from './StreamerCard'
import './StreamerGrid.css'

interface StreamerGridProps {
  streamers: Streamer[]
}

const StreamerGrid = ({ streamers }: StreamerGridProps) => {
  if (streamers.length === 0) {
    return (
      <section className="streamer-grid-empty" aria-live="polite">
        <p>Nenhum streamer encontrado</p>
      </section>
    )
  }

  return (
    <section className="streamer-grid" aria-live="polite">
      {streamers.map((streamer) => (
        <StreamerCard key={streamer.username} streamer={streamer} />
      ))}
    </section>
  )
}

export default StreamerGrid
