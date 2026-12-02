import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import { useDebounce } from '../hooks/useDebounce'
import { useMovies } from '../hooks/useMovies'
import './Home.css'

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

function mapMovieToCard(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster: movie.poster_path ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null,
    year: movie.release_date ? movie.release_date.slice(0, 4) : '',
    overview: movie.overview,
  }
}

function Home() {
  const [searchValue, setSearchValue] = useState('')
  const debouncedQuery = useDebounce(searchValue, 400)
  const { movies, loading, error } = useMovies(debouncedQuery)

  const trimmedQuery = debouncedQuery.trim()
  const adaptedMovies = movies.map(mapMovieToCard)
  const showEmpty = !loading && !error && trimmedQuery !== '' && adaptedMovies.length === 0

  return (
    <div className="home">
      <header className="home__header">
        <div className="home__header-inner">
          <div className="home__logo" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 10h20M7 4l3 6M14 4l3 6" />
            </svg>
          </div>
          <div className="home__brand">
            <h1 className="home__title">CineSearch</h1>
            <span className="home__subtitle">TMDB Explorer Engine</span>
          </div>
        </div>
      </header>

      <main className="home__main">
        <SearchBar
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        {loading && <p className="home__status">Cargando...</p>}

        {!loading && error && (
          <p className="home__status home__status--error" role="alert">
            {error}
          </p>
        )}

        {showEmpty && (
          <p className="home__status">
            No se encontraron películas para «{trimmedQuery}»
          </p>
        )}

        {!loading && !error && adaptedMovies.length > 0 && (
          <MovieGrid movies={adaptedMovies} />
        )}
      </main>
    </div>
  )
}

export default Home
