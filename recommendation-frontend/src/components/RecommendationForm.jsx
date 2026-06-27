import { useState } from "react";
import { getRecommendations } from "../services/api";
import RecommendationCard from "./RecommendationCard";
import Loader from "./Loader";

export default function RecommendationForm() {
  const [userId, setUserId] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResults([]);
    setLoading(true);

    try {
      const data = await getRecommendations(userId);

      // Fake confidence score (enterprise demo style)
      const enriched = data.recommended_items.map((id, index) => ({
        id,
        name: `Item ${id}`,
        category: "Tech / Business",
        score: 1 - index * 0.12,
      }));

      setResults(enriched);
    } catch {
      setError("Backend not reachable or invalid user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <h2>Enterprise Recommendation Dashboard</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <button type="submit">Generate Recommendations</button>
      </form>

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {results.map((item) => (
          <RecommendationCard
            key={item.id}
            item={item}
            score={item.score}
          />
        ))}
      </div>
    </div>
  );
}
