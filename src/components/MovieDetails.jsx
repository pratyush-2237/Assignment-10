function MovieDetails({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="details-content">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450/1e293b/ffffff?text=No+Poster"
            }
            alt={movie.Title}
          />

          <div className="details-text">
            <h2>{movie.Title}</h2>

            <p className="rating">
              ⭐ IMDb Rating: {movie.imdbRating}
            </p>

            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Runtime:</strong> {movie.Runtime}</p>
            <p><strong>Language:</strong> {movie.Language}</p>
            <p><strong>Released:</strong> {movie.Released}</p>

            <h3>Plot</h3>
            <p>{movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;