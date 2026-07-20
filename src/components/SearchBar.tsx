import './SearchBar.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="search-bar">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="search-input"
        placeholder="Buscar streamer..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar streamer"
      />
    </div>
  )
}

export default SearchBar
