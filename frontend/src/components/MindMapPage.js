import React from 'react';
import Icon from './Icon';
import '../styles/MindMapPage.css';

const MindMapPage = ({ setCurrentPage }) => {
  return (
    <div className="mindmap-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => setCurrentPage('chat')}>
          <Icon name="chevronLeft" size={24} />
        </button>
        <div className="page-title">
          <Icon name="brain" size={32} color="#CF6DFC" />
          <h1>Mind Map</h1>
        </div>
      </div>

      <div className="mindmap-content">
        <div className="mindmap-container">
          <p className="ai-message">
            <Icon name="robot" size={20} color="#CF6DFC" />
            AI is generating a mind map from your study content...
          </p>
          
          <div className="mindmap-placeholder">
            <Icon name="map" size={64} color="#BDB96A" />
            <p>Interactive mind map will be generated here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindMapPage;
