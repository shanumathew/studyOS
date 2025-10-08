import React, { useContext } from 'react';
import { UIStateContext } from '../context/UIStateContext';
import '../styles/Sidebar.css';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { uiState, updateUIState } = useContext(UIStateContext);

  const menuItems = [
    { id: 'nav-dashboard', icon: '📊', label: 'Dashboard', active: true },
    { id: 'nav-analytics', icon: '📈', label: 'Analytics', active: false },
    { id: 'nav-projects', icon: '📁', label: 'Projects', active: false },
    { id: 'nav-tasks', icon: '✅', label: 'Tasks', active: false },
    { id: 'nav-calendar', icon: '📅', label: 'Calendar', active: false },
    { id: 'nav-messages', icon: '💬', label: 'Messages', active: false },
    { id: 'nav-settings', icon: '⚙️', label: 'Settings', active: false },
  ];

  const handleMenuClick = (itemId) => {
    updateUIState({ activeMenu: itemId });
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : 'closed'}`} id="sidebar">
        <div className="sidebar-header" id="sidebar-header">
          <div className="logo">
            <span className="logo-icon">🤖</span>
            {isOpen && <span className="logo-text">AI Studio</span>}
          </div>
        </div>

        <nav className="sidebar-nav" id="sidebar-nav">
          {menuItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className={`nav-item ${uiState.activeMenu === item.id ? 'active' : ''}`}
              onClick={() => handleMenuClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {isOpen && <span className="nav-label">{item.label}</span>}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer" id="sidebar-footer">
          <div className="user-profile" id="user-profile">
            <div className="avatar">👤</div>
            {isOpen && (
              <div className="user-info">
                <div className="user-name">John Doe</div>
                <div className="user-role">AI User</div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
    </>
  );
};

export default Sidebar;
