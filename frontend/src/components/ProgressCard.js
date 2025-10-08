import React from 'react';
import '../styles/ProgressCard.css';

const ProgressCard = () => {
  const progressData = [
    { id: 'progress-1', label: 'Project Completion', value: 75, color: '#667eea' },
    { id: 'progress-2', label: 'Team Productivity', value: 85, color: '#764ba2' },
    { id: 'progress-3', label: 'Client Satisfaction', value: 92, color: '#f093fb' },
    { id: 'progress-4', label: 'Code Quality', value: 88, color: '#4facfe' },
  ];

  return (
    <div className="progress-card" id="progress-card">
      <div className="progress-header">
        <h3 className="progress-title">Progress Metrics</h3>
        <p className="progress-subtitle">Current status overview</p>
      </div>

      <div className="progress-list" id="progress-list">
        {progressData.map((item) => (
          <div key={item.id} className="progress-item" id={item.id}>
            <div className="progress-label-row">
              <span className="progress-label">{item.label}</span>
              <span className="progress-value">{item.value}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar"
                style={{
                  width: `${item.value}%`,
                  background: `linear-gradient(90deg, ${item.color} 0%, ${item.color}80 100%)`
                }}
              >
                <div className="progress-glow" style={{ background: item.color }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressCard;
