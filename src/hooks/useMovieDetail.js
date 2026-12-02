import { useEffect, useState } from 'react'
import { getMovieDetail } from '../api/tmdb'

/**
 * Hook para obtener el detalle de una película por su ID desde TMDB.
 */
export function useMovieDetail(id) {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDetail() {
      setLoading(true)
      setError(null)

      try {
        const data = await getMovieDetail(id, controller.signal)
        setMovie(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'No se pudo cargar el detalle de la película.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    if (id) {
      loadDetail()
    }

    return () => controller.abort()
  }, [id])

  return { movie, loading, error }
}
