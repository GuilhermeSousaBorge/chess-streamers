import type { Streamer } from '../services/api'
import './StreamerCard.css'

interface StreamerCardProps {
  streamer: Streamer
}

const StreamerCard = ({ streamer }: StreamerCardProps) => {
  const handleClick = () => {
    window.open(streamer.twitch_url, '_blank', 'noopener,noreferrer')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <article
      className={`streamer-card${streamer.is_live ? ' live' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Abrir Twitch de ${streamer.username}`}
    >
      {streamer.is_live && (
        <span
          className="live-indicator"
          aria-label={`${streamer.username} está ao vivo`}
        />
      )}
      <img
        className="streamer-avatar"
        src={streamer.avatar}
        alt={`Avatar de ${streamer.username}`}
        loading="lazy"
      />
      <p className="streamer-name">{streamer.username}</p>
    </article>
  )
}

export default StreamerCard
