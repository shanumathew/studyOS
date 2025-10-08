import React from 'react';
import Icon from './Icon';
import '../styles/Header.css';

const Header = ({ voiceMode, setVoiceMode, toggleSidebar, toggleUploadPanel }) => {
  return (
    <header className="header" id="main-header">
      <div className="header-content">
        <div className="header-left">
          <button className="menu-btn" onClick={toggleSidebar}>
            <Icon name="menu" size={24} />
          </button>
          <div className="app-logo">
            <Icon name="graduationCap" size={32} color="#CF6DFC" />
            <h1 className="app-title">StudyOS</h1>
          </div>
        </div>
        
        <div className="header-right">
          <button className="upload-btn" onClick={toggleUploadPanel}>
            <Icon name="upload" size={20} />
            <span className="upload-text">Upload Files</span>
          </button>

          <button 
            className={`voice-mode-btn ${voiceMode ? 'active' : ''}`}
            onClick={() => setVoiceMode(!voiceMode)}
            title={voiceMode ? "Disable Voice Mode" : "Enable Voice Mode"}
          >
            <Icon name={voiceMode ? "mic" : "micOff"} size={20} />
            <span className="voice-label">{voiceMode ? "Voice On" : "Voice Off"}</span>
          </button>
          
          <div className="ai-status">
            <div className="status-indicator active"></div>
            <span className="status-text">AI Active</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
