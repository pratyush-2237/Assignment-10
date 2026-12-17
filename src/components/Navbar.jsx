function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <span>🎬</span> CineSearch
      </div>

      <div className="nav-links">
        <button
          className={activeTab === "movies" ? "active" : ""}
          onClick={() => setActiveTab("movies")}
        >
          Discover
        </button>

        <button
          className={activeTab === "favorites" ? "active" : ""}
          onClick={() => setActiveTab("favorites")}
        >
          ♥ Favorites
        </button>
      </div>
    </nav>
  );
}

export default Navbar;