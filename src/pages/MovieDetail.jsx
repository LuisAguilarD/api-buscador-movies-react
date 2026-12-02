import { Link, useParams } from 'react-router-dom'
import { useMovieDetail } from '../hooks/useMovieDetail'
import './MovieDetail.css'

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280'

function formatCurrency(amount) {
  if (!amount) return 'No disponible'
  return `${new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)} USD`
}

function formatRuntime(minutes) {
  if (!minutes) return null
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m (${minutes} min)` : `${minutes} min`
}

function MovieDetail() {
  const { id } = useParams()
  const { movie, loading, error } = useMovieDetail(id)

  const year = movie?.release_date ? movie.release_date.slice(0, 4) : ''
  const runtimeLabel = formatRuntime(movie?.runtime)
  const posterUrl = movie?.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : null
  const backdropUrl = movie?.backdrop_path
    ? `${TMDB_BACKDROP_BASE}${movie.backdrop_path}`
    : null

  return (
    <div className="detail">
      {backdropUrl && (
        <div className="detail__backdrop" aria-hidden="true">
          <img
            src={backdropUrl}
            alt=""
            className="detail__backdrop-img"
          />
          <div className="detail__backdrop-fade" />
        </div>
      )}

      <header className="detail__header">
        <div className="detail__header-inner">
          <Link to="/" className="detail__brand">
            <div className="detail__logo" aria-hidden="true">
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
            <div>
              <span className="detail__brand-title">CineSearch</span>
              <span className="detail__brand-subtitle">TMDB Explorer Engine</span>
            </div>
          </Link>

          <Link to="/" className="detail__back">
            ← Volver al catálogo
          </Link>
        </div>
      </header>

      <main className="detail__main">
        {loading && <p className="detail__status">Cargando...</p>}

        {!loading && error && (
          <p className="detail__status detail__status--error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && movie && (
          <div className="detail__layout">
            <aside className="detail__sidebar">
              <div className="detail__poster-card">
                {posterUrl ? (
                  <img
                    src={posterUrl}
                    alt={`Póster de ${movie.title}`}
                    className="detail__poster"
                  />
                ) : (
                  <div className="detail__poster-placeholder">
                    <span>Sin póster</span>
                  </div>
                )}
              </div>

              <div className="detail__scores">
                <div className="detail__scores-header">
                  <span>Puntuación TMDB</span>
                  <span className="detail__scores-badge">Verificado</span>
                </div>
                <div className="detail__scores-grid">
                  <div className="detail__score-box">
                    <span className="detail__score-label">Calificación</span>
                    <span className="detail__score-value">
                      ★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                    </span>
                    <span className="detail__score-sub">de 10</span>
                  </div>
                  <div className="detail__score-box">
                    <span className="detail__score-label">Votos</span>
                    <span className="detail__score-value">
                      {movie.vote_count ?? 0}
                    </span>
                    <span className="detail__score-sub">reseñas</span>
                  </div>
                </div>
              </div>
            </aside>

            <section className="detail__content">
              <div className="detail__meta-top">
                {movie.original_title && (
                  <span>{movie.original_title}</span>
                )}
                {year && <span className="detail__meta-year">{year}</span>}
                {runtimeLabel && (
                  <span className="detail__meta-pill">{runtimeLabel}</span>
                )}
                {movie.status && (
                  <span className="detail__meta-pill">{movie.status}</span>
                )}
              </div>

              <h1 className="detail__title">{movie.title}</h1>

              {movie.tagline && (
                <p className="detail__tagline">«{movie.tagline}»</p>
              )}

              {movie.genres?.length > 0 && (
                <div className="detail__genres">
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className="detail__genre">
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <div className="detail__panel">
                <h2 className="detail__section-title">Sinopsis Argumental</h2>
                <p className="detail__overview">
                  {movie.overview || 'Sin sinopsis disponible.'}
                </p>
                {movie.production_companies?.length > 0 && (
                  <p className="detail__companies">
                    Producción:{' '}
                    {movie.production_companies.map((c) => c.name).join(' • ')}
                  </p>
                )}
              </div>

              <div className="detail__section-header">
                <h2 className="detail__section-title">
                  Ficha Técnica &amp; Rendimiento
                </h2>
                <span className="detail__tmdb-id">TMDB ID: #{movie.id}</span>
              </div>

              <div className="detail__facts-grid">
                <div className="detail__fact-card">
                  <span className="detail__fact-label">Fecha de estreno</span>
                  <span className="detail__fact-value">
                    {movie.release_date || 'No disponible'}
                  </span>
                </div>
                <div className="detail__fact-card">
                  <span className="detail__fact-label">Idioma original</span>
                  <span className="detail__fact-value">
                    {movie.original_language
                      ? movie.original_language.toUpperCase()
                      : 'No disponible'}
                  </span>
                </div>
                <div className="detail__fact-card">
                  <span className="detail__fact-label">
                    Presupuesto de producción
                  </span>
                  <span className="detail__fact-value">
                    {formatCurrency(movie.budget)}
                  </span>
                </div>
                <div className="detail__fact-card">
                  <span className="detail__fact-label">Recaudación mundial</span>
                  <span className="detail__fact-value detail__fact-value--accent">
                    {formatCurrency(movie.revenue)}
                  </span>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}

export default MovieDetail
