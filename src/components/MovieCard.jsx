function MovieCard({ movie, onDetails, onFavorite, isFavorite }) {
  return (
    <div className="movie-card">
      <div className="poster-container">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450/1e293b/ffffff?text=No+Poster"
          }
          alt={movie.Title}
        />

        <button
          className={`favorite-btn ${isFavorite ? "selected" : ""}`}
          onClick={() => onFavorite(movie)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>{movie.Year}</span>
          <span>{movie.Type}</span>
        </div>

        <button
          className="details-btn"
          onClick={() => onDetails(movie.imdbID)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default MovieCard;