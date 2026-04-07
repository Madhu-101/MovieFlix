import { useState } from "react";
import TrailerModal from "./TrailerModal";

function MovieCard({ movie, index }) {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <div
        className="card"
        style={{ animationDelay: `${index * 0.06}s` }}
        onClick={() => setOpen(true)}
      >
        {/* Poster */}
        {movie.poster && !imgError ? (
          <img
            className="card-poster"
            src={movie.poster}
            alt={movie.title}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card-poster-fallback">🎬</div>
        )}

        {/* Hover Overlay */}
        <div className="card-overlay">
          <div className="card-overlay-title">{movie.title}</div>
          {movie.description && (
            <p className="card-desc">{movie.description}</p>
          )}
          <button className="trailer-btn" onClick={(e) => { e.stopPropagation(); setOpen(true); }}>
            ▶ Watch Trailer
          </button>
        </div>

        {/* Bottom Info */}
        <div className="card-info">
          <div className="card-title">{movie.title}</div>
          <div className="card-meta">
            <span>{movie.year}</span>
            {movie.rating && (
              <span className="card-rating">⭐ {movie.rating}</span>
            )}
          </div>
        </div>
      </div>

      {open && (
        <TrailerModal
          trailer={movie.trailer}
          title={movie.title}
          close={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default MovieCard;
