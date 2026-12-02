import { Link } from 'react-router-dom'
import './MovieCard.css'

/**
 * Tarjeta visual de película con póster (o placeholder), año, título y sinopsis.
 */
function MovieCard({ id, poster, title, year, overview }) {
  const cardContent = (
    <>
      <div className="movie-card__poster-wrapper">
        {poster ? (
          <img
            src={poster}
            alt={`Póster de ${title}`}
            className="movie-card__poster"
            loading="lazy"
          />
        ) : (
          <div className="movie-card__placeholder" aria-label="Sin póster disponible">
            <svg
              className="movie-card__placeholder-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="3" width="20" height="18" rx="2" />
              <path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5" />
            </svg>
            <span className="movie-card__placeholder-text">Sin póster</span>
          </div>
        )}

        {year && <span className="movie-card__year">{year}</span>}
      </div>

      <div className="movie-card__content">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__overview">
          {overview || 'Sin sinopsis disponible.'}
        </p>
      </div>
    </>
  )

  if (id) {
    return (
      <Link to={`/movie/${id}`} className="movie-card">
        {cardContent}
      </Link>
    )
  }

  return <article className="movie-card">{cardContent}</article>
}

export default MovieCard
