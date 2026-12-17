import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import Pagination from "./components/Pagination";
import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Avengers");
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState("movies");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (activeTab !== "movies" || !search.trim()) return;

    const fetchMovies = async () => {
      setLoading(true);
      setError("");
      setMovies([]);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}&page=${page}`
        );

        const data = await response.json();

        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalPages(Math.ceil(Number(data.totalResults) / 10));
        } else {
          setError(data.Error || "No movies found.");
          setTotalPages(1);
        }
      } catch {
        setError("Something went wrong. Please try again.");
      }

      setLoading(false);
    };

    fetchMovies();
  }, [search, page, activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setSearch(input.trim());
    setPage(1);
    setActiveTab("movies");
  };

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.imdbID === movie.imdbID
      );

      if (exists) {
        return prev.filter(
          (item) => item.imdbID !== movie.imdbID
        );
      }

      return [...prev, movie];
    });
  };

  const fetchMovieDetails = async (id) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        alert(data.Error || "Unable to load movie details.");
      }
    } catch {
      alert("Unable to load movie details.");
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const displayedMovies =
    activeTab === "favorites" ? favorites : movies;

  return (
    <div className="app">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <header className="hero">
        <div className="hero-content">
          <h1>
            Discover Your Next <span>Favorite Movie</span>
          </h1>

          <p>
            Explore thousands of movies, discover hidden gems
            and build your personal collection.
          </p>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button type="submit">
              Search
            </button>
          </form>
        </div>
      </header>

      <main className="container">
        <div className="section-header">
          <div>
            <h2>
              {activeTab === "favorites"
                ? "♥ Your Favorites"
                : "Trending Discoveries"}
            </h2>

            <p>
              {activeTab === "favorites"
                ? `${favorites.length} movies saved`
                : `Results for "${search}"`}
            </p>
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching movies...</p>
          </div>
        )}

        {!loading && error && activeTab === "movies" && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && displayedMovies.length > 0 && (
          <div className="movie-grid">
            {displayedMovies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onDetails={fetchMovieDetails}
                onFavorite={toggleFavorite}
                isFavorite={favorites.some(
                  (item) => item.imdbID === movie.imdbID
                )}
              />
            ))}
          </div>
        )}

        {!loading &&
          activeTab === "favorites" &&
          favorites.length === 0 && (
            <div className="empty-state">
              <h2>♥</h2>
              <h3>No Favorites Yet</h3>
              <p>
                Start adding movies to your favorite collection.
              </p>

              <button
                onClick={() => setActiveTab("movies")}
              >
                Explore Movies
              </button>
            </div>
          )}

        {activeTab === "movies" &&
          !loading &&
          !error &&
          movies.length > 0 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
      </main>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <footer>
        <h3>🎬 CineSearch</h3>
        <p>
          Discover Movies. Explore Stories. Save Favorites.
        </p>
        <p>Powered by OMDb API</p>
        <p>© 2026 CineSearch. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;