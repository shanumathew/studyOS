import React, { useState, useRef, useContext } from 'react';
import { UIStateContext } from '../context/UIStateContext';
import Icon from './Icon';
import '../styles/FileUploadPanel.css';

const FileUploadPanel = ({ isOpen, setIsOpen }) => {
  const { uiState, updateUIState } = useContext(UIStateContext);
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: 'Calculus_Chapter5.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: 'Today, 10:30 AM' },
    { id: 2, name: 'Chemistry_Notes.pptx', type: 'pptx', size: '5.1 MB', uploadedAt: 'Yesterday' },
    { id: 3, name: 'Biology_Diagram.png', type: 'image', size: '1.2 MB', uploadedAt: 'Dec 6' },
  ]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    fileArray.forEach((file) => {
      const fileType = file.type.includes('pdf') ? 'pdf' : 
                       file.type.includes('presentation') || file.name.endsWith('.pptx') || file.name.endsWith('.ppt') ? 'pptx' :
                       file.type.includes('image') ? 'image' : 'document';

      const newFile = {
        id: Date.now() + Math.random(),
        name: file.name,
        type: fileType,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        uploadedAt: 'Just now'
      };

      setUploadedFiles(prev => [newFile, ...prev]);
    });
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = (fileId) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== fileId));
  };

  const getFileTypeColor = (type) => {
    switch (type) {
      case 'pdf': return '#ef4444';
      case 'pptx': return '#f97316';
      case 'image': return '#8b5cf6';
      default: return '#6366f1';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="upload-panel-overlay" onClick={() => setIsOpen(false)}></div>
      <div className="file-upload-panel" id="file-upload-panel">
        <div className="panel-header">
          <div className="panel-title-section">
            <h2>Study Materials</h2>
            <p className="panel-subtitle">{uploadedFiles.length} files uploaded</p>
          </div>
          <button className="close-panel-btn" onClick={() => setIsOpen(false)}>
            <Icon name="x" size={20} />
          </button>
        </div>

        <div
          className={`upload-drop-zone ${dragActive ? 'drag-active' : ''}`}
          id="upload-drop-zone"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleButtonClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            id="file-input"
            className="file-input-hidden"
            multiple
            accept=".pdf,.ppt,.pptx,.doc,.docx,.jpg,.jpeg,.png,.gif"
            onChange={handleChange}
          />
          <div className="upload-icon">
            <Icon name="upload" size={48} color="#CF6DFC" />
          </div>
          <h3>Drag & Drop Files Here</h3>
          <p>or click to browse</p>
          <div className="supported-formats">
            <span className="format-badge">PDF</span>
            <span className="format-badge">PPT</span>
            <span className="format-badge">Images</span>
            <span className="format-badge">Documents</span>
          </div>
        </div>

        <div className="uploaded-files-section">
          <h3 className="section-title">Your Files</h3>
          <div className="files-list" id="files-list">
            {uploadedFiles.length === 0 ? (
              <div className="no-files">
                <Icon name="folder" size={48} color="#BDB96A" />
                <p>No files uploaded yet</p>
              </div>
            ) : (
              uploadedFiles.map((file) => (
                <div key={file.id} className="file-item" id={`file-${file.id}`}>
                  <div className="file-icon" style={{ background: `${getFileTypeColor(file.type)}20`, color: getFileTypeColor(file.type) }}>
                    <Icon name="fileText" size={24} color={getFileTypeColor(file.type)} />
                  </div>
                  <div className="file-details">
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">
                      <span className="file-size">{file.size}</span>
                      <span className="file-separator">•</span>
                      <span className="file-date">{file.uploadedAt}</span>
                    </div>
                  </div>
                  <div className="file-actions">
                    <button className="file-action-btn delete-btn" onClick={() => handleDelete(file.id)} title="Delete">
                      <Icon name="trash" size={18} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default FileUploadPanel;
