import { useEffect, useState } from 'react'
import { getPopularMovies, searchMovies } from '../api/tmdb'

/**
 * Obtiene películas populares o resultados de búsqueda según el query.
 */
export function useMovies(query = '') {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const trimmedQuery = query.trim()

    async function loadMovies() {
      setLoading(true)
      setError(null)

      try {
        const results = trimmedQuery
          ? await searchMovies(trimmedQuery, 1, controller.signal)
          : await getPopularMovies(1, controller.signal)
        setMovies(results)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ocurrió un error al cargar las películas.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadMovies()

    return () => controller.abort()
  }, [query])

  return { movies, loading, error }
}
