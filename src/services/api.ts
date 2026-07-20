const API_URL = 'https://api.chess.com/pub/streamers'

export interface StreamerPlatform {
  type: string
  stream_url: string
  channel_url: string
  is_live: boolean
  is_main_live_platform: boolean
}

export interface Streamer {
  username: string
  avatar: string
  twitch_url: string
  url: string
  is_live: boolean
  is_community_streamer: boolean
  platforms: StreamerPlatform[]
}

interface StreamersResponse {
  streamers: Streamer[]
}

export const getStreamers = async (): Promise<Streamer[]> => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`Erro ao buscar streamers (HTTP ${response.status})`)
  }

  const data: StreamersResponse = await response.json()
  return data.streamers
}
