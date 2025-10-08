import React from 'react';
import '../styles/StatsCard.css';

const StatsCard = ({ id, title, value, change, icon, color }) => {
  const isPositive = change.startsWith('+');

  return (
    <div className="stats-card" id={id} style={{ borderLeft: `4px solid ${color}` }}>
      <div className="stats-card-header">
        <div className="stats-icon" style={{ background: `${color}20`, color: color }}>
          {icon}
        </div>
        <div className={`stats-change ${isPositive ? 'positive' : 'negative'}`}>
          {change}
        </div>
      </div>
      <div className="stats-content">
        <h3 className="stats-value">{value}</h3>
        <p className="stats-title">{title}</p>
      </div>
      <div className="stats-sparkline" style={{ background: `linear-gradient(90deg, ${color}40 0%, ${color}00 100%)` }}>
      </div>
    </div>
  );
};

export default StatsCard;
