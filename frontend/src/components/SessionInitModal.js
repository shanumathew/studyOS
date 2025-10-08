import React, { useState, useContext } from 'react';
import { StudyStateContext } from '../context/StudyStateContext';
import Icon from './Icon';
import '../styles/SessionInitModal.css';

const SessionInitModal = ({ onClose }) => {
  const { startSession } = useContext(StudyStateContext);
  const [formData, setFormData] = useState({
    department: '',
    subjectCode: '',
    topic: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await startSession(formData);
      onClose();
    } catch (error) {
      alert('Failed to start session. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Icon name="graduationCap" size={24} color="#CF6DFC" /> Start New Study Session</h2>
          <button className="close-btn" onClick={onClose}><Icon name="x" size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="session-form">
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input
              type="text"
              id="department"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="e.g., Computer Science"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subjectCode">Subject Code</label>
            <input
              type="text"
              id="subjectCode"
              value={formData.subjectCode}
              onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
              placeholder="e.g., CS101"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <input
              type="text"
              id="topic"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              placeholder="e.g., Data Structures - Binary Trees"
              required
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Starting...' : 'Start Session'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessionInitModal;
