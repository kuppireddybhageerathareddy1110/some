export default function RecommendationCard({ item, score }) {
  return (
    <div className="card-item">
      <h4>{item.name}</h4>
      <p className="category">{item.category}</p>
      <p className="score">Confidence: {(score * 100).toFixed(1)}%</p>
    </div>
  );
}
