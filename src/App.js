import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import MoviesList from "./components/MoviesList";
import MovieDetail from "./pages/MovieDetail";
import { useTranslation } from "react-i18next";
import LanguageDropdown from "./components/LanguageDropdown";

function App() {
  const { i18n } = useTranslation();

  const [language, setLanguage] = useState("es-ES");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  // Cambiar idioma
  const handleLanguageChange = (lng) => {
    setLanguage(lng);
    i18n.changeLanguage(lng);
  };

  return (
    <Router>
      <div className="bg-gray-100 dark:bg-gray-900 min-h-screen relative">
        {/* Aquí el dropdown arriba a la derecha con posición absoluta */}
        <LanguageDropdown language={language} onChange={handleLanguageChange} />

        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <NavBar
                  onSearchChange={setSearchQuery}
                  onGenreChange={setSelectedGenre}
                  selectedGenre={selectedGenre}
                  searchQuery={searchQuery}
                  onClearFilters={() => {
                    setSearchQuery("");
                    setSelectedGenre("");
                  }}
                  language={language}
                />
                <MoviesList
                  searchQuery={searchQuery}
                  selectedGenre={selectedGenre}
                  language={language}
                />
              </>
            }
          />
          <Route
            path="/movie/:id"
            element={<MovieDetail language={language} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
