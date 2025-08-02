import { useState, useEffect, useCallback, useRef } from "react";
import {
  fetchPopularMovies,
  searchMovies,
  fetchMoviesByGenre,
} from "../utils/api";

export const useMovies = (searchQuery, selectedGenre, language = "es-ES") => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const observer = useRef();

  const sortByReleaseDateDesc = (movieArray) => {
    return movieArray.slice().sort((a, b) => {
      if (!a.release_date) return 1;
      if (!b.release_date) return -1;
      return new Date(b.release_date) - new Date(a.release_date);
    });
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    let newMovies = [];

    if (searchQuery) {
      newMovies = await searchMovies(searchQuery, page, language);
    } else if (selectedGenre) {
      newMovies = await fetchMoviesByGenre(selectedGenre, page, language);
    } else {
      newMovies = await fetchPopularMovies(page, language);
    }

    // Ordenamos las nuevas películas por fecha descendente
    newMovies = sortByReleaseDateDesc(newMovies);

    setMovies((prev) => (page === 1 ? newMovies : [...prev, ...newMovies]));
    setHasMore(newMovies.length > 0);
    setLoading(false);
  }, [searchQuery, selectedGenre, page, language]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const lastMovieRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  useEffect(() => {
    setPage(1);
    setMovies([]);
  }, [searchQuery, selectedGenre, language]);

  return { movies, loading, hasMore, lastMovieRef };
};
