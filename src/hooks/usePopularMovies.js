import { useEffect, useState } from 'react'
import { getPopularMovies } from '../api/tmdb'

/**
 * Hook para obtener películas populares desde TMDB.
 */
export function usePopularMovies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPopular() {
      setLoading(true)
      setError(null)

      try {
        const results = await getPopularMovies(1, controller.signal)
        setMovies(results)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudieron cargar las películas.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadPopular()

    return () => controller.abort()
  }, [])

  return { movies, loading, error }
}
