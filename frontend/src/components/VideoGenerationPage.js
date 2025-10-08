import React from 'react';
import Icon from './Icon';
import '../styles/VideoGenerationPage.css';

const VideoGenerationPage = ({ setCurrentPage }) => {
  return (
    <div className="video-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => setCurrentPage('chat')}>
          <Icon name="chevronLeft" size={24} />
        </button>
        <div className="page-title">
          <Icon name="video" size={32} color="#CF6DFC" />
          <h1>Video Generation</h1>
        </div>
      </div>

      <div className="video-content">
        <div className="video-container">
          <p className="ai-message">
            <Icon name="robot" size={20} color="#CF6DFC" />
            AI is creating an educational video based on your content...
          </p>
          
          <div className="video-placeholder">
            <Icon name="video" size={64} color="#BDB96A" />
            <p>Generated video will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerationPage;
