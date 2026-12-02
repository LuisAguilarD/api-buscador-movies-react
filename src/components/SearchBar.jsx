import './SearchBar.css'

/**
 * Barra de búsqueda controlada.
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <svg
        className="search-bar__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        className="search-bar__input"
        placeholder="Buscar por título, director o actor..."
        value={value}
        onChange={onChange}
        aria-label="Buscar películas"
      />
    </div>
  )
}

export default SearchBar
