const BASE_URL = import.meta.env.VITE_URL_BASE_API
const API_KEY = import.meta.env.VITE_API_KEY_API

/**
 * Ejecuta una petición GET a TMDB con los parámetros requeridos.
 */
async function fetchFromTmdb(endpoint, params = {}, signal) {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'es-MX',
    ...params,
  })

  const response = await fetch(
    `${BASE_URL}${endpoint}?${searchParams}`,
    signal ? { signal } : undefined
  )

  if (!response.ok) {
    throw new Error(`Error al consultar TMDB (HTTP ${response.status})`)
  }

  return response.json()
}

/**
 * Obtiene la lista de películas populares desde TMDB.
 */
export async function getPopularMovies(page = 1, signal) {
  const data = await fetchFromTmdb('movie/popular', { page }, signal)
  return data.results ?? []
}

/**
 * Busca películas por texto en TMDB.
 */
export async function searchMovies(query, page = 1, signal) {
  const data = await fetchFromTmdb('search/movie', { query, page }, signal)
  return data.results ?? []
}

/**
 * Obtiene el detalle de una película por su ID en TMDB.
 */
export async function getMovieDetail(id, signal) {
  return fetchFromTmdb(`movie/${id}`, {}, signal)
}
