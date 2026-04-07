const MOODS = [
  { name: "happy",    emoji: "😄" },
  { name: "romantic", emoji: "💕" },
  { name: "excited",  emoji: "⚡" },
  { name: "sleepy",   emoji: "🌙" },
  { name: "scared",   emoji: "👻" },
];

function MoodSelector({ getMovies, activeMood }) {
  return (
    <section className="mood-section">
      <p className="mood-label">How are you feeling tonight?</p>
      <div className="mood-grid">
        {MOODS.map((m) => (
          <button
            key={m.name}
            className={`mood-btn ${activeMood === m.name ? "active" : ""}`}
            onClick={() => getMovies(m.name)}
          >
            <span className="mood-emoji">{m.emoji}</span>
            <span className="mood-name">{m.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default MoodSelector;
