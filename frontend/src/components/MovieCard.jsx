import { Heart } from "lucide-react";

function MovieCard({ movie }) {
  function onFavoriteClick() {
    alert(`clicked ${movie.title}`);
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.img_url} alt={movie.title} />
        <div className="movie-overlay">
          <button
            type="button"
            className="favorite-btn"
            onClick={onFavoriteClick}
          >
            <Heart />
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
