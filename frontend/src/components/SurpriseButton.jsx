import axios from "axios";

function SurpriseButton({ setMovies, setActiveMood }) {
  const surprise = async () => {
    try {
      const res = await axios.get("/api/surprise");
      setMovies([res.data]);
      setActiveMood(null);
    } catch (err) {
      console.error("Surprise error:", err);
    }
  };

  return (
    <div className="surprise-wrap">
      <button className="surprise-btn" onClick={surprise}>
        <span className="surprise-icon">🎲</span>
        Surprise Me
      </button>
    </div>
  );
}

export default SurpriseButton;
