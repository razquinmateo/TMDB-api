import { Link } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie, refProp }) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      ref={refProp}
      className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden flex flex-col hover:scale-[1.02] transition-transform duration-200"
    >
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=Sin+imagen"
        }
        alt={movie.title}
        className="w-full h-72 object-cover"
      />
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-2">{movie.title}</h2>
          <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
            {movie.overview || "Sin descripción disponible."}
          </p>
        </div>
        <div className="mt-4">
          <span className="inline-block bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
