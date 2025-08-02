# React Movies App con Multi-Idioma

Este proyecto es una aplicación React para buscar y explorar películas usando la API de TMDb (The Movie Database). Incluye soporte multi-idioma (español e inglés) usando `react-i18next`.

---

## Características

- Búsqueda de películas por nombre.
- Filtrado por género.
- Vista de detalles de cada película con información completa.
- Soporte multi-idioma (español / inglés) con selector de idioma.
- Diseño responsivo.
- Paginación infinita para cargar más resultados.

---

## Tecnologías

- React
- React Router
- react-i18next
- Tailwind CSS
- API TMDb (The Movie Database)

---

## Instalación

1. Clonar el repositorio

```bash
git clone https://github.com/razquinmateo/TMDB-Api
cd TMDB-Api
```

2. Instalar dependencias

```bash
npm install
```

3. Crear un archivo `.env` en la raíz con tu API key de TMDb:

```
REACT_APP_TMDB_API_KEY=tu_api_key_aqui
```

4. Ejecutar en modo desarrollo

```bash
npm start
```

La app estará disponible en `http://localhost:3000`

---

## Estructura del proyecto

- `src/components/` - Componentes reutilizables (Header, NavBar, LanguageDropdown, etc)
- `src/pages/` - Páginas principales (MovieDetail)
- `src/utils/api.js` - Funciones para consumir la API de TMDb con soporte para idioma
- `src/locales/` - Archivos JSON para traducciones `en.json` y `es.json`
- `src/App.js` - Configuración principal con rutas y manejo de idioma

---

## Uso

- Cambia el idioma usando el dropdown en la esquina superior derecha.
- Busca películas usando la barra de búsqueda.
- Filtra por géneros con el dropdown.
- Haz clic en una película para ver detalles.

---

## Notas

- La descripción y nombres de géneros se traducen automáticamente según el idioma seleccionado, usando la API de TMDb.
- Los textos estáticos de la UI usan `react-i18next` y archivos de traducción JSON.

---

## Licencia

MIT

---

## Autor

Mateo Razquin
