import { useEffect, useState } from "react";
import { Menu } from "@headlessui/react";
import { fetchGenres } from "../utils/api";
import { ChevronDownIcon, CheckIcon } from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next";

export default function GenreDropdown({
  onGenreSelect,
  selectedGenreId,
  language = "es-ES",
}) {
  const { t } = useTranslation();
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    async function loadGenres() {
      const fetchedGenres = await fetchGenres(language);
      setGenres(fetchedGenres);
    }
    loadGenres();
  }, [language]);

  const selectedGenreName =
    selectedGenreId === ""
      ? t("allGenres")
      : genres.find((g) => g.id === parseInt(selectedGenreId))?.name ||
        t("allGenres");

  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="inline-flex justify-center w-full sm:w-48 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
        {selectedGenreName}
        <ChevronDownIcon className="ml-2 -mr-1 h-5 w-5" />
      </Menu.Button>
      <Menu.Items className="absolute z-10 mt-2 min-w-full max-h-96 overflow-auto origin-top-left bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md shadow-lg p-2 flex flex-col items-center gap-2">
        <Menu.Item>
          {({ active }) => (
            <button
              onClick={() => onGenreSelect("")}
              className={`w-full px-4 py-2 rounded whitespace-nowrap text-center ${
                selectedGenreId === ""
                  ? "bg-blue-500 text-white font-semibold"
                  : "bg-transparent text-gray-800 dark:text-gray-200"
              } ${active ? "bg-blue-300 dark:bg-blue-600 text-white" : ""}`}
            >
              {t("allGenres")}
            </button>
          )}
        </Menu.Item>
        {genres.map((genre) => (
          <Menu.Item key={genre.id}>
            {({ active }) => (
              <button
                onClick={() => onGenreSelect(genre.id)}
                className={`w-full px-4 py-2 rounded whitespace-nowrap text-center ${
                  selectedGenreId === genre.id
                    ? "bg-blue-500 text-white font-semibold"
                    : "bg-transparent text-gray-800 dark:text-gray-200"
                } ${active ? "bg-blue-300 dark:bg-blue-600 text-white" : ""}`}
              >
                {genre.name}
              </button>
            )}
          </Menu.Item>
        ))}
      </Menu.Items>
    </Menu>
  );
}
