import React, { createContext, useState, useEffect } from 'react';

export const UIStateContext = createContext();

export const UIStateProvider = ({ children }) => {
  const [uiState, setUIState] = useState({
    activeSession: 'session-1',
    theme: 'light',
    sidebarOpen: true,
    uploadedFiles: [],
    chatMessages: [],
    sessions: [],
    studentInfo: {
      name: 'Student',
      totalSessions: 24,
      totalQuestions: 156,
      studyTime: '42h'
    }
  });

  // Update specific UI state properties
  const updateUIState = (updates) => {
    setUIState(prevState => ({
      ...prevState,
      ...updates
    }));
  };

  // Toggle element visibility
  const toggleVisibility = (elementId) => {
    setUIState(prevState => ({
      ...prevState,
      visibility: {
        ...prevState.visibility,
        [elementId]: !prevState.visibility[elementId]
      }
    }));
  };

  // Update element style
  const updateElementStyle = (elementId, styles) => {
    const element = document.getElementById(elementId);
    if (element) {
      Object.assign(element.style, styles);
    }
  };

  // Update element content
  const updateElementContent = (elementId, content) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = content;
    }
  };

  // Click element programmatically
  const clickElement = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.click();
    }
  };

  // Add uploaded file
  const addUploadedFile = (file) => {
    setUIState(prevState => ({
      ...prevState,
      uploadedFiles: [...prevState.uploadedFiles, { id: Date.now(), ...file }]
    }));
  };

  // Remove uploaded file
  const removeUploadedFile = (fileId) => {
    setUIState(prevState => ({
      ...prevState,
      uploadedFiles: prevState.uploadedFiles.filter(file => file.id !== fileId)
    }));
  };

  // Add chat message
  const addChatMessage = (message) => {
    setUIState(prevState => ({
      ...prevState,
      chatMessages: [...prevState.chatMessages, { id: Date.now(), ...message }]
    }));
  };

  // Add notification
  const addNotification = (notification) => {
    setUIState(prevState => ({
      ...prevState,
      notifications: [...(prevState.notifications || []), { id: Date.now(), ...notification }]
    }));
  };

  // Execute AI command
  const executeAICommand = async (command) => {
    // This will be connected to the Django backend
    console.log('Executing AI command:', command);
    
    // Example command parsing (will be replaced by backend AI)
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes('new session') || lowerCommand.includes('start session')) {
      updateUIState({ activeSession: `session-${Date.now()}` });
    } else if (lowerCommand.includes('previous') || lowerCommand.includes('history')) {
      clickElement('sessions-nav');
    } else if (lowerCommand.includes('upload') || lowerCommand.includes('add file')) {
      clickElement('upload-btn');
    }

    return { success: true, message: 'Command executed' };
  };

  const contextValue = {
    uiState,
    updateUIState,
    toggleVisibility,
    updateElementStyle,
    updateElementContent,
    clickElement,
    addUploadedFile,
    removeUploadedFile,
    addChatMessage,
    addNotification,
    executeAICommand
  };

  return (
    <UIStateContext.Provider value={contextValue}>
      {children}
    </UIStateContext.Provider>
  );
};
