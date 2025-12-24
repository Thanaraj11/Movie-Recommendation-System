import { useState } from "react";
import "./App.css";

function App() {
  const [movie, setMovie] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!movie.trim()) return alert("Please enter a movie name");
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/recommend', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ movie: movie.trim() }),
      });

      if (!response.ok) {
        throw new Error("Movie not found or backend error");
      }

      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      alert(error.message);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      getRecommendations();
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h2>🎬 Movie Recommendation System</h2>
        <p>Discover movies similar to your favorites. Enter a movie name and get personalized recommendations!</p>
      </div>

      <div className="search-container">
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter movie name (e.g., Inception, The Matrix, Titanic)"
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
            disabled={loading}
          />
          <button
            onClick={getRecommendations}
            className="search-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="loading-spinner" style={{width: '20px', height: '20px', borderWidth: '2px'}}></div>
                Searching...
              </>
            ) : (
              <>
                🎯 Get Recommendations
              </>
            )}
          </button>
        </div>
      </div>

      <div className="recommendations-section">
        <h3 className="section-title">
          🍿 Recommended Movies
          {recommendations.length > 0 && ` (${recommendations.length} found)`}
        </h3>
        
        {loading ? (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Finding the best movie recommendations for you...</p>
          </div>
        ) : recommendations.length > 0 ? (
          <ul className="movie-list">
            {recommendations.map((rec, index) => (
              <li key={index} className="movie-item">
                <span className="movie-number">{index + 1}</span>
                <span className="movie-name">{rec}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <div>🎞️</div>
            <p>Enter a movie name above to see recommendations</p>
            <p style={{fontSize: '0.9rem', marginTop: '10px', opacity: 0.7}}>
              Your recommended movies will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;