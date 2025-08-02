import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieById, fetchMovieCredits } from "../utils/api";
import MovieDetailSkeleton from "../components/MovieDetailSkeleton";
import { useTranslation } from "react-i18next";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieDetail({ language = "es-ES" }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState(null);

  useEffect(() => {
    fetchMovieById(id, language).then(setMovie);
    fetchMovieCredits(id, language).then(setCredits);
  }, [id, language]);

  function formatDate(dateString) {
    if (!dateString) return t("unknown");
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  }

  const navigate = useNavigate();

  if (!movie || !credits) return <MovieDetailSkeleton />;

  const director = credits.crew?.find((person) => person.job === "Director");
  const mainActors = credits.cast?.slice(0, 5) || [];
  const releaseYear = movie.release_date?.slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-900 dark:text-white">
      {/* Título */}
      <h1 className="text-4xl font-bold text-center mb-6">
        {movie.title} {releaseYear && `(${releaseYear})`}
      </h1>

      {/* Imagen */}
      <div className="flex justify-center mb-6">
        <img
          src={
            movie.poster_path
              ? `${IMAGE_BASE_URL}${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=Sin+imagen"
          }
          alt={movie.title}
          className="rounded-lg shadow-lg max-w-xs sm:max-w-sm md:max-w-md"
        />
      </div>

      {/* Descripción */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">
          <strong>{t("synopsis")}</strong>
        </h2>
        <p className="text-justify">{movie.overview || t("noDescription")}</p>
      </div>

      {/* Director */}
      {director && (
        <p>
          <strong>{t("director")}:</strong> {director.name}
        </p>
      )}

      {/* Actores principales */}
      {mainActors.length > 0 && (
        <div>
          <strong>{t("mainActors")}:</strong>
          <ul className="list-disc list-inside">
            {mainActors.map((actor) => (
              <li key={actor.cast_id || actor.credit_id}>
                <b>{actor.name}</b> {t("as")} {actor.character}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Detalles extra */}
      <div className="space-y-2 mt-6 text-sm sm:text-base text-left">
        {/* Géneros */}
        {movie.genres && movie.genres.length > 0 && (
          <p>
            <strong>{t("genres")}:</strong>{" "}
            {movie.genres.map((g) => g.name).join(", ")}
          </p>
        )}

        {/* Duración */}
        <p>
          <strong>{t("duration")}:</strong>{" "}
          {movie.runtime ? `${movie.runtime} ${t("minutes")}` : t("unknown")}
        </p>
        {/* Estado */}
        <p>
          <strong>{t("status")}:</strong> {movie.status || t("unknown")}
        </p>
        {/* Fecha de estreno */}
        <p>
          <strong>{t("releaseDate")}:</strong> {formatDate(movie.release_date)}
        </p>
        {/* Puntaje */}
        <p>
          <strong>{t("score")}:</strong> ⭐ {movie.vote_average.toFixed(1)}
        </p>
      </div>

      {/* Botón volver a inicio */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          {t("backHome")}
        </button>
      </div>
    </div>
  );
}
