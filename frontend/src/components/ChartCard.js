import React, { useState } from 'react';
import '../styles/ChartCard.css';

const ChartCard = () => {
  const [activeTab, setActiveTab] = useState('week');

  const chartData = {
    week: [65, 75, 70, 85, 80, 90, 95],
    month: [70, 75, 80, 85, 90, 88, 95],
    year: [60, 70, 75, 80, 85, 90, 95],
  };

  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = chartData[activeTab];
  const maxValue = Math.max(...data);

  return (
    <div className="chart-card" id="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Performance Overview</h3>
          <p className="chart-subtitle">Track your progress over time</p>
        </div>
        <div className="chart-tabs" id="chart-tabs">
          <button
            className={`tab-btn ${activeTab === 'week' ? 'active' : ''}`}
            onClick={() => setActiveTab('week')}
            id="tab-week"
          >
            Week
          </button>
          <button
            className={`tab-btn ${activeTab === 'month' ? 'active' : ''}`}
            onClick={() => setActiveTab('month')}
            id="tab-month"
          >
            Month
          </button>
          <button
            className={`tab-btn ${activeTab === 'year' ? 'active' : ''}`}
            onClick={() => setActiveTab('year')}
            id="tab-year"
          >
            Year
          </button>
        </div>
      </div>

      <div className="chart-container" id="chart-display">
        <div className="chart-bars">
          {data.map((value, index) => (
            <div key={index} className="bar-wrapper">
              <div
                className="bar"
                style={{
                  height: `${(value / maxValue) * 100}%`,
                  animationDelay: `${index * 0.1}s`
                }}
                id={`bar-${index}`}
              >
                <div className="bar-value">{value}%</div>
              </div>
              <div className="bar-label">{labels[index]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#667eea' }}></div>
          <span>Current Period</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: '#764ba2' }}></div>
          <span>Previous Period</span>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
