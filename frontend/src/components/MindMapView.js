import React, { useContext, useEffect, useState } from 'react';
import { StudyStateContext } from '../context/StudyStateContext';
import Icon from './Icon';
import '../styles/MindMapView.css';

const MindMapView = () => {
  const { currentSession, mindMap, generateMindMap } = useContext(StudyStateContext);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await generateMindMap();
    } catch (error) {
      alert('Failed to generate mind map');
    } finally {
      setLoading(false);
    }
  };

  if (!currentSession) {
    return (
      <div className="mindmap-view empty-state">
        <div className="empty-icon"><Icon name="map" size={64} color="#94a3b8" /></div>
        <h3>No Active Session</h3>
        <p>Start a study session to generate mind maps</p>
      </div>
    );
  }

  if (!mindMap && !loading) {
    return (
      <div className="mindmap-view empty-state">
        <div className="empty-icon"><Icon name="brain" size={64} color="#94a3b8" /></div>
        <h3>Mind Map Not Generated Yet</h3>
        <p>Generate a visual mind map of your topic to better understand connections</p>
        <button className="btn-primary generate-btn" onClick={handleGenerate}>
          Generate Mind Map
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mindmap-view loading-state">
        <div className="loading-spinner"></div>
        <p>Generating your mind map...</p>
      </div>
    );
  }

  return (
    <div className="mindmap-view">
      <div className="mindmap-header">
        <h2><Icon name="map" size={24} color="#CF6DFC" /> Mind Map: {currentSession.topic}</h2>
        <button className="btn-refresh" onClick={handleGenerate}>Regenerate</button>
      </div>
      <div className="mindmap-container">
        <div className="central-node">
          <div className="node main-node">
            {currentSession.topic}
          </div>
        </div>
        {mindMap && mindMap.nodes && mindMap.nodes.map((node, index) => (
          <div key={index} className={`branch branch-${index % 4}`}>
            <div className="node sub-node">
              {node.title}
              {node.children && node.children.map((child, childIndex) => (
                <div key={childIndex} className="node leaf-node">
                  {child}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MindMapView;
