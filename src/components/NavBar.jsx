import GenreDropdown from "./GenreDropdown";
import { useTranslation } from "react-i18next";

export default function NavBar({
  onSearchChange,
  onGenreChange,
  selectedGenre,
  searchQuery,
  onClearFilters,
  language,
}) {
  const { t } = useTranslation();

  return (
    <nav className="bg-gray-100 dark:bg-gray-900 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center gap-4">
        <input
          type="text"
          placeholder={t("searchPlaceholder")}
          onChange={(e) => onSearchChange(e.target.value)}
          value={searchQuery}
          className="w-full sm:w-64 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <GenreDropdown
          onGenreSelect={onGenreChange}
          selectedGenreId={selectedGenre}
          language={language}
        />

        <button
          onClick={() => {
            onClearFilters();
          }}
          className="px-4 py-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
        >
          {t("clearFilters")}
        </button>
      </div>
    </nav>
  );
}
