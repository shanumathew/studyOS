import React, { useContext } from 'react';
import { UIStateContext } from '../context/UIStateContext';
import StatsCard from './StatsCard';
import ChartCard from './ChartCard';
import TaskList from './TaskList';
import ProgressCard from './ProgressCard';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { uiState } = useContext(UIStateContext);

  const statsData = [
    { id: 'stat-revenue', title: 'Total Revenue', value: '$45,231', change: '+12.5%', icon: '💰', color: '#667eea' },
    { id: 'stat-users', title: 'Active Users', value: '8,492', change: '+8.2%', icon: '👥', color: '#764ba2' },
    { id: 'stat-orders', title: 'Total Orders', value: '1,543', change: '+23.1%', icon: '📦', color: '#f093fb' },
    { id: 'stat-growth', title: 'Growth Rate', value: '35.8%', change: '+5.4%', icon: '📈', color: '#4facfe' },
  ];

  return (
    <div className="dashboard" id="dashboard-container">
      {/* Stats Grid */}
      <div className="stats-grid" id="stats-grid">
        {statsData.map((stat) => (
          <StatsCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="content-grid" id="content-grid">
        {/* Chart Section */}
        <div className="chart-section" id="chart-section">
          <ChartCard />
        </div>

        {/* Task List Section */}
        <div className="task-section" id="task-section">
          <TaskList />
        </div>
      </div>

      {/* Progress Section */}
      <div className="progress-section" id="progress-section">
        <ProgressCard />
      </div>

      {/* Activity Feed */}
      <div className="activity-feed" id="activity-feed">
        <div className="section-header">
          <h2>Recent Activity</h2>
          <button className="view-all-btn" id="view-all-activity">View All</button>
        </div>
        <div className="activity-list" id="activity-list">
          <div className="activity-item" id="activity-1">
            <div className="activity-icon" style={{ background: '#667eea' }}>📊</div>
            <div className="activity-content">
              <div className="activity-title">New report generated</div>
              <div className="activity-time">2 minutes ago</div>
            </div>
          </div>
          <div className="activity-item" id="activity-2">
            <div className="activity-icon" style={{ background: '#764ba2' }}>👤</div>
            <div className="activity-content">
              <div className="activity-title">User Sarah joined the team</div>
              <div className="activity-time">15 minutes ago</div>
            </div>
          </div>
          <div className="activity-item" id="activity-3">
            <div className="activity-icon" style={{ background: '#f093fb' }}>✅</div>
            <div className="activity-content">
              <div className="activity-title">Task "Update UI" completed</div>
              <div className="activity-time">1 hour ago</div>
            </div>
          </div>
          <div className="activity-item" id="activity-4">
            <div className="activity-icon" style={{ background: '#4facfe' }}>💬</div>
            <div className="activity-content">
              <div className="activity-title">New message from AI Assistant</div>
              <div className="activity-time">2 hours ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
