import MovieCard from './MovieCard'
import './MovieGrid.css'

/**
 * Grilla responsive para mostrar tarjetas de películas.
 */
function MovieGrid({ movies }) {
  return (
    <section className="movie-grid" aria-label="Catálogo de películas">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          id={movie.id}
          poster={movie.poster}
          title={movie.title}
          year={movie.year}
          overview={movie.overview}
        />
      ))}
    </section>
  )
}

export default MovieGrid
