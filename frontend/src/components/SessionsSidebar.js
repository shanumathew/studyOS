import React, { useContext, useState } from 'react';
import { UIStateContext } from '../context/UIStateContext';
import Icon from './Icon';
import '../styles/SessionsSidebar.css';

const SessionsSidebar = ({ isOpen, setIsOpen }) => {
  const { uiState, updateUIState } = useContext(UIStateContext);

  const [sessions, setSessions] = useState([
    { id: 'session-1', title: 'Calculus Study Session', date: 'Today, 10:30 AM', preview: 'Discussed derivatives and integrals...' },
    { id: 'session-2', title: 'Chemistry Exam Prep', date: 'Yesterday, 3:45 PM', preview: 'Reviewed organic chemistry reactions...' },
    { id: 'session-3', title: 'History Essay Help', date: 'Dec 6, 2024', preview: 'Analyzed World War II causes...' },
    { id: 'session-4', title: 'Python Programming', date: 'Dec 5, 2024', preview: 'Learned about classes and objects...' },
    { id: 'session-5', title: 'Literature Analysis', date: 'Dec 4, 2024', preview: 'Discussed Shakespeare themes...' },
    { id: 'session-6', title: 'Biology Lab Report', date: 'Dec 3, 2024', preview: 'Helped with cell structure...' },
  ]);

  const handleSessionClick = (sessionId) => {
    updateUIState({ activeSession: sessionId });
  };

  const handleNewSession = () => {
    const newSession = {
      id: `session-${Date.now()}`,
      title: 'New Study Session',
      date: 'Just now',
      preview: 'Start your learning journey...'
    };
    setSessions([newSession, ...sessions]);
    updateUIState({ activeSession: newSession.id });
  };

  return (
    <>
      <div className={`sessions-sidebar ${isOpen ? 'open' : 'closed'}`} id="sessions-sidebar">
        <div className="sidebar-header" id="sidebar-header">
          <div className="logo">
            <span className="logo-icon"><Icon name="book" size={28} color="#CF6DFC" /></span>
            {isOpen && <span className="logo-text">StudyAI</span>}
          </div>
        </div>

        <button className="new-session-btn" id="new-session-btn" onClick={handleNewSession}>
          {isOpen ? (
            <>
              <span className="btn-icon"><Icon name="plus" size={18} /></span>
              <span>New Study Session</span>
            </>
          ) : (
            <span className="btn-icon"><Icon name="plus" size={18} /></span>
          )}
        </button>

        <div className="sessions-header" id="sessions-header">
          {isOpen && <h3>Previous Sessions</h3>}
        </div>

        <nav className="sessions-nav" id="sessions-nav">
          {sessions.map((session) => (
            <div
              key={session.id}
              id={session.id}
              className={`session-item ${uiState.activeSession === session.id ? 'active' : ''}`}
              onClick={() => handleSessionClick(session.id)}
            >
              <div className="session-icon"><Icon name="messageCircle" size={20} color="#C1BFFF" /></div>
              {isOpen && (
                <div className="session-content">
                  <div className="session-title">{session.title}</div>
                  <div className="session-date">{session.date}</div>
                  <div className="session-preview">{session.preview}</div>
                </div>
              )}
              <button className="session-delete" onClick={(e) => {
                e.stopPropagation();
                setSessions(sessions.filter(s => s.id !== session.id));
              }}>
                <Icon name="trash" size={16} color="#e74c3c" />
              </button>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer" id="sidebar-footer">
          <div className="user-profile" id="user-profile">
            <div className="avatar"><Icon name="user" size={24} color="#ffffff" /></div>
            {isOpen && (
              <div className="user-info">
                <div className="user-name">Student</div>
                <div className="user-role">Learning Mode</div>
              </div>
            )}
          </div>
          {isOpen && (
            <div className="study-stats">
              <div className="stat-item">
                <span className="stat-value">24</span>
                <span className="stat-label">Sessions</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">156</span>
                <span className="stat-label">Questions</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">42h</span>
                <span className="stat-label">Study Time</span>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
    </>
  );
};

export default SessionsSidebar;
