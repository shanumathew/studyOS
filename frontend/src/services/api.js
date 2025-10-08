import axios from 'axios';

// Configure base URL for FastAPI backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Study Agent Service - Complete StudyOS 2.0 Architecture
export const studyAgentService = {
  // ===== SESSION MANAGEMENT =====
  createSession: async (sessionData) => {
    try {
      const response = await apiClient.post('/session/start', sessionData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create session');
    }
  },

  getSessions: async () => {
    try {
      const response = await apiClient.get('/sessions');
      return response.data;
    } catch (error) {
      throw new Error('Failed to get sessions');
    }
  },

  getSession: async (sessionId) => {
    try {
      const response = await apiClient.get(`/sessions/${sessionId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to get session');
    }
  },

  endSession: async (sessionId, feedback) => {
    try {
      const response = await apiClient.post(`/session/${sessionId}/end`, { feedback });
      return response.data;
    } catch (error) {
      throw new Error('Failed to end session');
    }
  },

  // ===== LEARNING AGENT =====
  getRecommendations: async (sessionId) => {
    try {
      const response = await apiClient.get(`/agents/learning/recommendations/${sessionId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to get recommendations');
    }
  },

  sendMessage: async (sessionId, message) => {
    try {
      const response = await apiClient.post(`/agents/learning/chat`, {
        session_id: sessionId,
        message: message
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to send message');
    }
  },

  getChatHistory: async (sessionId) => {
    try {
      const response = await apiClient.get(`/sessions/${sessionId}/chat`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to get chat history');
    }
  },

  uploadFiles: async (sessionId, files) => {
    try {
      const formData = new FormData();
      formData.append('session_id', sessionId);
      
      for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i]);
      }

      const response = await apiClient.post('/agents/learning/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to upload files');
    }
  },

  analyzeFiles: async (sessionId, fileIds) => {
    try {
      const response = await apiClient.post(`/agents/learning/analyze`, {
        session_id: sessionId,
        file_ids: fileIds
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to analyze files');
    }
  },

  // ===== INSIGHT AGENT =====
  generateMindMap: async (sessionId) => {
    try {
      const response = await apiClient.post(`/agents/insight/mindmap`, {
        session_id: sessionId
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to generate mind map');
    }
  },

  getMindMap: async (sessionId) => {
    try {
      const response = await apiClient.get(`/agents/insight/mindmap/${sessionId}`);
      return response.data;
    } catch (error) {
      return null;
    }
  },

  generateQuiz: async (sessionId) => {
    try {
      const response = await apiClient.post(`/agents/insight/quiz`, {
        session_id: sessionId
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to generate quiz');
    }
  },

  getQuiz: async (sessionId) => {
    try {
      const response = await apiClient.get(`/agents/insight/quiz/${sessionId}`);
      return response.data;
    } catch (error) {
      return null;
    }
  },

  submitQuizAnswer: async (sessionId, questionId, answer) => {
    try {
      const response = await apiClient.post(`/agents/insight/quiz/answer`, {
        session_id: sessionId,
        question_id: questionId,
        answer: answer
      });
      return response.data;
    } catch (error) {
      throw new Error('Failed to submit quiz answer');
    }
  },

  submitFeedback: async (sessionId, feedback) => {
    try {
      const response = await apiClient.post(`/session/${sessionId}/feedback`, feedback);
      return response.data;
    } catch (error) {
      throw new Error('Failed to submit feedback');
    }
  },
};

export default apiClient;
