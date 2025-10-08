import React, { createContext, useState, useEffect } from 'react';
import { studyAgentService } from '../services/api';

export const StudyStateContext = createContext();

export const StudyStateProvider = ({ children }) => {
  const [currentSession, setCurrentSession] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [mindMap, setMindMap] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [cognitiveData, setCognitiveData] = useState({
    fatigueScore: 0,
    circadianScore: 0,
    focusLevel: 100,
    sessionDuration: 0,
  });
  const [recommendations, setRecommendations] = useState([]);

  // Load previous sessions on mount
  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const data = await studyAgentService.getSessions();
      setSessions(data);
    } catch (error) {
      console.error('Failed to load sessions:', error);
    }
  };

  // Start a new study session
  const startSession = async (sessionData) => {
    try {
      const newSession = await studyAgentService.createSession(sessionData);
      setCurrentSession(newSession);
      setMessages([{
        id: Date.now(),
        type: 'ai',
        text: `Welcome! Let's start learning about ${sessionData.topic}. I'm your AI study assistant. Feel free to ask questions or upload materials.`
      }]);
      
      // Get initial recommendations from Learning Agent
      const recs = await studyAgentService.getRecommendations(newSession.session_id);
      setRecommendations(recs);
      
      return newSession;
    } catch (error) {
      console.error('Failed to start session:', error);
      throw error;
    }
  };

  // End current session
  const endSession = async (feedback) => {
    if (!currentSession) return;
    
    try {
      await studyAgentService.endSession(currentSession.session_id, feedback);
      setCurrentSession(null);
      setMessages([]);
      setUploadedFiles([]);
      setMindMap(null);
      setQuiz(null);
      await loadSessions();
    } catch (error) {
      console.error('Failed to end session:', error);
      throw error;
    }
  };

  // Load an existing session
  const loadSession = async (sessionId) => {
    try {
      const session = await studyAgentService.getSession(sessionId);
      setCurrentSession(session);
      
      const chatHistory = await studyAgentService.getChatHistory(sessionId);
      setMessages(chatHistory);
      
      // Load mind map if exists
      const mindMapData = await studyAgentService.getMindMap(sessionId);
      if (mindMapData) setMindMap(mindMapData);
      
      // Load quiz if exists
      const quizData = await studyAgentService.getQuiz(sessionId);
      if (quizData) setQuiz(quizData);
      
    } catch (error) {
      console.error('Failed to load session:', error);
    }
  };

  // Send a message to AI
  const sendMessage = async (text) => {
    if (!currentSession) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Send to Learning Agent
      const response = await studyAgentService.sendMessage(currentSession.session_id, text);
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: response.message,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      
      return response;
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  // Upload files
  const uploadFiles = async (files) => {
    if (!currentSession) return;

    try {
      const uploadedFileData = await studyAgentService.uploadFiles(
        currentSession.session_id,
        files
      );
      
      setUploadedFiles(prev => [...prev, ...uploadedFileData]);
      
      // Trigger content extraction and analysis
      const analysis = await studyAgentService.analyzeFiles(
        currentSession.session_id,
        uploadedFileData.map(f => f.file_id)
      );
      
      // Add AI message about the uploaded content
      const aiMessage = {
        id: Date.now(),
        type: 'ai',
        text: `I've analyzed your uploaded materials. ${analysis.summary}. Feel free to ask me questions about the content!`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      
      return uploadedFileData;
    } catch (error) {
      console.error('Failed to upload files:', error);
      throw error;
    }
  };

  // Generate mind map
  const generateMindMap = async () => {
    if (!currentSession) return;

    try {
      const mindMapData = await studyAgentService.generateMindMap(currentSession.session_id);
      setMindMap(mindMapData);
      return mindMapData;
    } catch (error) {
      console.error('Failed to generate mind map:', error);
      throw error;
    }
  };

  // Generate quiz
  const generateQuiz = async () => {
    if (!currentSession) return;

    try {
      const quizData = await studyAgentService.generateQuiz(currentSession.session_id);
      setQuiz(quizData);
      return quizData;
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      throw error;
    }
  };

  // Submit quiz answer
  const submitQuizAnswer = async (questionId, answer) => {
    if (!currentSession || !quiz) return;

    try {
      const result = await studyAgentService.submitQuizAnswer(
        currentSession.session_id,
        questionId,
        answer
      );
      
      // Update quiz with result
      setQuiz(prev => ({
        ...prev,
        questions: prev.questions.map(q =>
          q.id === questionId ? { ...q, ...result } : q
        )
      }));
      
      return result;
    } catch (error) {
      console.error('Failed to submit quiz answer:', error);
      throw error;
    }
  };

  // Update cognitive data (called periodically by Cognitive Agent)
  const updateCognitiveData = (data) => {
    setCognitiveData(prev => ({ ...prev, ...data }));
  };

  const contextValue = {
    currentSession,
    sessions,
    messages,
    uploadedFiles,
    setUploadedFiles,
    mindMap,
    quiz,
    cognitiveData,
    recommendations,
    startSession,
    endSession,
    loadSession,
    sendMessage,
    uploadFiles,
    generateMindMap,
    generateQuiz,
    submitQuizAnswer,
    updateCognitiveData,
    loadSessions,
  };

  return (
    <StudyStateContext.Provider value={contextValue}>
      {children}
    </StudyStateContext.Provider>
  );
};
