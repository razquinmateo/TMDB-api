import React from "react";
import { useMovies } from "../hooks/useMovies";
import MovieCard from "./MovieCard";
import ScrollToTopButton from "./ScrollToTopButton";
import MovieCardSkeleton from "./MovieCardSkeleton";

export default function MoviesList({ searchQuery, selectedGenre, language }) {
  const { movies, loading, hasMore, lastMovieRef } = useMovies(
    searchQuery,
    selectedGenre,
    language
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading && movies.length === 0
          ? Array.from({ length: 8 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))
          : movies.map((movie, index) => {
              const ref = index === movies.length - 1 ? lastMovieRef : null;
              return <MovieCard key={movie.id} movie={movie} refProp={ref} />;
            })}
      </div>

      {loading && movies.length > 0 && (
        <p className="text-center mt-6">Cargando más películas...</p>
      )}

      {!hasMore && !loading && (
        <p className="text-center mt-6 text-gray-500">No hay más resultados</p>
      )}

      <ScrollToTopButton />
    </div>
  );
}
