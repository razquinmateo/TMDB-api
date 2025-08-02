const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Películas populares
export const fetchPopularMovies = async (page = 1, language = "es-ES") => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=${language}&page=${page}`
  );
  const data = await res.json();
  return data.results;
};

// Búsqueda por nombre
export const searchMovies = async (query, page = 1, language = "es-ES") => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=${language}&query=${query}&page=${page}`
  );
  const data = await res.json();
  return data.results;
};

// Obtener géneros
export const fetchGenres = async (language = "es-ES") => {
  const res = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=${language}`
  );
  const data = await res.json();
  return data.genres;
};

// Películas por género
export const fetchMoviesByGenre = async (
  genreId,
  page = 1,
  language = "es-ES",
  sortBy = ""
) => {
  const res = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=${language}&with_genres=${genreId}&page=${page}&sort_by=${sortBy}`
  );
  const data = await res.json();
  return data.results;
};

// Detalles por ID
export async function fetchMovieById(id, language = "es-ES") {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=${language}`
  );
  if (!res.ok) throw new Error("Error al cargar los detalles de la película");
  return res.json();
}

// Créditos (actores y director)
export async function fetchMovieCredits(movieId, language = "es-ES") {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}&language=${language}`
  );
  if (!res.ok) throw new Error("Error al obtener créditos");
  return res.json();
}
