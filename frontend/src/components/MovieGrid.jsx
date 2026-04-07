import MovieCard from "./MovieCard";

function MovieGrid({ movies, loading, activeMood }) {
  if (loading) {
    return (
      <div className="loading">
        <div className="loading-dot" />
        <div className="loading-dot" />
        <div className="loading-dot" />
      </div>
    );
  }

  if (!activeMood && movies.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎬</div>
        <div className="empty-title">Pick a Mood</div>
        <p className="empty-sub">Choose how you're feeling and we'll find the perfect film</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <div className="empty-title">No Films Found</div>
        <p className="empty-sub">Try seeding the database with: npm run seed</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {movies.map((m, i) => (
        <MovieCard key={m._id} movie={m} index={i} />
      ))}
    </div>
  );
}

export default MovieGrid;
