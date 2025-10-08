import React, { useState, useContext } from 'react';
import { StudyStateContext } from '../context/StudyStateContext';
import Icon from './Icon';
import '../styles/FeedbackModal.css';

const FeedbackModal = ({ onClose }) => {
  const { currentSession, endSession } = useContext(StudyStateContext);
  const [feedback, setFeedback] = useState({
    confidence: 3,
    duration: 'just-right',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await endSession(feedback);
      onClose();
    } catch (error) {
      alert('Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Icon name="pencil" size={24} color="#CF6DFC" /> Session Feedback</h2>
          <p className="modal-subtitle">Help us improve your learning experience</p>
        </div>
        
        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label>How confident are you about this topic?</label>
            <div className="confidence-slider">
              <input
                type="range"
                min="1"
                max="5"
                value={feedback.confidence}
                onChange={(e) => setFeedback({ ...feedback, confidence: parseInt(e.target.value) })}
              />
              <div className="slider-labels">
                <span>Not confident</span>
                <span className="confidence-value">{feedback.confidence}/5</span>
                <span>Very confident</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Session duration feedback</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="duration"
                  value="too-short"
                  checked={feedback.duration === 'too-short'}
                  onChange={(e) => setFeedback({ ...feedback, duration: e.target.value })}
                />
                <span>Too short</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="duration"
                  value="just-right"
                  checked={feedback.duration === 'just-right'}
                  onChange={(e) => setFeedback({ ...feedback, duration: e.target.value })}
                />
                <span>Just right</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="duration"
                  value="too-long"
                  checked={feedback.duration === 'too-long'}
                  onChange={(e) => setFeedback({ ...feedback, duration: e.target.value })}
                />
                <span>Too long</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Additional feedback (optional)</label>
            <textarea
              id="notes"
              rows="4"
              value={feedback.notes}
              onChange={(e) => setFeedback({ ...feedback, notes: e.target.value })}
              placeholder="Share your thoughts, suggestions, or concerns..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Skip
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit & End Session'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackModal;
