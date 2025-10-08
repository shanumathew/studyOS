import React from 'react';
import Icon from './Icon';
import '../styles/CalendarPage.css';

const CalendarPage = ({ setCurrentPage }) => {
  return (
    <div className="calendar-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => setCurrentPage('chat')}>
          <Icon name="chevronLeft" size={24} />
        </button>
        <div className="page-title">
          <Icon name="calendar" size={32} color="#CF6DFC" />
          <h1>Study Calendar</h1>
        </div>
      </div>

      <div className="calendar-content">
        <div className="calendar-container">
          <p className="ai-message">
            <Icon name="robot" size={20} color="#CF6DFC" />
            AI is managing your study schedule. Google Calendar integration coming soon...
          </p>
          
          <div className="calendar-placeholder">
            <Icon name="calendar" size={64} color="#BDB96A" />
            <p>Calendar view will be integrated here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
