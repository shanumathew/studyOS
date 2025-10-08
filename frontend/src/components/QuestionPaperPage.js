import React from 'react';
import Icon from './Icon';
import '../styles/QuestionPaperPage.css';

const QuestionPaperPage = ({ setCurrentPage }) => {
  return (
    <div className="questionpaper-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => setCurrentPage('chat')}>
          <Icon name="chevronLeft" size={24} />
        </button>
        <div className="page-title">
          <Icon name="fileText" size={32} color="#CF6DFC" />
          <h1>Question Paper Prediction</h1>
        </div>
      </div>

      <div className="questionpaper-content">
        <div className="qp-container">
          <p className="ai-message">
            <Icon name="robot" size={20} color="#CF6DFC" />
            AI is analyzing your PYQs (Previous Year Questions) to predict patterns and help with revision...
          </p>
          
          <div className="qp-placeholder">
            <Icon name="target" size={64} color="#BDB96A" />
            <p>Question prediction analysis will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionPaperPage;
