import { FilmIcon } from "@heroicons/react/24/solid";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-7xl mx-auto px-4 py-10 flex items-center gap-4">
        <FilmIcon className="h-10 w-10 text-blue-600" />
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
          TheMovieDB
        </h1>
      </div>
    </header>
  );
}
