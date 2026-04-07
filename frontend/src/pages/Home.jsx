import { useState } from "react";
import axios from "axios";
import MoodSelector from "../components/MoodSelector";
import MovieGrid from "../components/MovieGrid";
import SurpriseButton from "../components/SurpriseButton";

function Home() {
  const [movies, setMovies] = useState([]);
  const [activeMood, setActiveMood] = useState(null);
  const [loading, setLoading] = useState(false);

  const getMovies = async (mood) => {
    setActiveMood(mood);
    setLoading(true);
    try {
      const res = await axios.get(`/api/movies/${mood}`);
      setMovies(res.data);
    } catch (err) {
      console.error("Error fetching movies:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-logo">MoodFlix</div>
        <div className="header-tagline">Watch What You Feel</div>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1 className="hero-title">
          WATCH WHAT<br />YOU <span>FEEL</span>
        </h1>
        <p className="hero-sub">Select your mood · Get your movie</p>
      </section>

      {/* Mood Selector */}
      <MoodSelector activeMood={activeMood} getMovies={getMovies} />

      {/* Surprise Button */}
      <SurpriseButton setMovies={setMovies} setActiveMood={setActiveMood} />

      {/* Results */}
      {movies.length > 0 && !loading && (
        <div className="results-header">
          <div className="results-title">
            {activeMood ? activeMood.toUpperCase() : "SURPRISE"} PICKS
          </div>
          <div className="results-count">{movies.length} films</div>
        </div>
      )}

      {/* Grid */}
      <MovieGrid movies={movies} loading={loading} activeMood={activeMood} />

      {/* Footer */}
      <footer className="footer">© 2025 MoodFlix — Powered by MERN Stack</footer>
    </>
  );
}

export default Home;
