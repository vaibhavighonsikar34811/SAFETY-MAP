import "./StatsCard.css";

function StatsCard({ icon, title, value, subtitle }) {
  return (
    <div className="stats-card premium-hover fade-in">
      <div className="stats-icon">
        {icon}
      </div>

      <div className="stats-content">
        <h3>{title}</h3>

        <h1>{value}</h1>

        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export default StatsCard;