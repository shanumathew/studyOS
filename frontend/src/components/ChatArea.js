import React, { useState, useRef, useEffect, useContext } from 'react';
import Icon from './Icon';
import geminiService from '../services/gemini';
import voiceService from '../services/voice';
import { StudyStateContext } from '../context/StudyStateContext';
import '../styles/ChatArea.css';

const ChatArea = ({ setCurrentPage, voiceMode }) => {
  const { uploadedFiles } = useContext(StudyStateContext);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: 'ai', 
      text: 'Hello! I\'m your StudyOS AI Assistant. I can help you with:\n\n• Study scheduling (Calendar)\n• Question paper predictions from your PYQs\n• Creating mind maps\n• Generating educational videos\n\nJust tell me what you need, and I\'ll take care of the rest!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Voice mode effect
  useEffect(() => {
    if (voiceMode && voiceService.isSupported()) {
      startVoiceRecognition();
    } else {
      stopVoiceRecognition();
    }

    return () => {
      stopVoiceRecognition();
    };
  }, [voiceMode]);

  const startVoiceRecognition = () => {
    try {
      setIsListening(true);
      recognitionRef.current = voiceService.startListening(
        (transcript, isFinal) => {
          if (isFinal) {
            setInputValue(transcript);
            setInterimTranscript('');
            // Auto-send after final transcript
            setTimeout(() => {
              if (transcript.trim()) {
                handleSendWithText(transcript);
              }
            }, 500);
          } else {
            setInterimTranscript(transcript);
          }
        },
        (error) => {
          console.error('Voice recognition error:', error);
          setIsListening(false);
        }
      );
    } catch (error) {
      console.error('Failed to start voice recognition:', error);
      setIsListening(false);
    }
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      voiceService.stopListening(recognitionRef.current);
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimTranscript('');
  };

  // Format markdown-style text to HTML
  const formatMessage = (text) => {
    return text
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') // Bold **text**
      .replace(/\*([^*]+)\*/g, '<em>$1</em>') // Italic *text*
      .replace(/\n/g, '<br/>') // Line breaks
      .replace(/• /g, '• ') // Bullet points (preserve)
      .replace(/(\d+)\.\s/g, '<br/>$1. '); // Numbered lists
  };

  const handleSendWithText = async (text) => {
    if (!text.trim()) return;

    // Stop any ongoing speech before sending new message
    if (voiceMode) {
      voiceService.stopSpeaking();
    }

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Build context with uploaded files
      let messageWithContext = text;
      
      if (uploadedFiles && uploadedFiles.length > 0) {
        const fileContext = uploadedFiles.map(file => {
          if (file.content && file.content.length < 10000) {
            return `\n\n[File: ${file.name}]\n${file.content}`;
          } else {
            return `\n\n[Uploaded file: ${file.name} (${file.type})]`;
          }
        }).join('');
        
        messageWithContext = `${text}\n\n--- Available Study Materials ---${fileContext}`;
      }

      // Get AI response from AI with conversation history and file context
      const response = await geminiService.sendMessage(messageWithContext, messages);

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);

      // Stop previous speech and speak the new response if voice mode is on
      if (voiceMode) {
        voiceService.stopSpeaking();
        setTimeout(() => {
          voiceService.speak(response.text);
        }, 100);
      }

      // Navigate if AI determined a navigation intent
      if (response.navigation) {
        setTimeout(() => setCurrentPage(response.navigation), 1000);
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: 'I apologize, but I\'m having trouble connecting right now. Please check your internet connection and try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const handleSend = async () => {
    handleSendWithText(inputValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleStopSpeaking = () => {
    voiceService.stopSpeaking();
  };

  return (
    <div className="chat-area" id="chat-area">
      <div className="chat-messages-container" id="chat-messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-message ${message.type}`}
            id={`chat-message-${message.id}`}
          >
            <div className="message-avatar-container">
              {message.type === 'ai' ? (
                <div className="message-avatar ai-avatar"><Icon name="robot" size={24} color="#ffffff" /></div>
              ) : (
                <div className="message-avatar user-avatar"><Icon name="user" size={24} color="#ffffff" /></div>
              )}
            </div>
            <div className="message-content-wrapper">
              <div className="message-bubble">
                <div 
                  className="message-text" 
                  dangerouslySetInnerHTML={{ __html: formatMessage(message.text) }}
                />
                <div className="message-timestamp">{message.timestamp}</div>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="chat-message ai">
            <div className="message-avatar-container">
              <div className="message-avatar ai-avatar"><Icon name="robot" size={24} color="#ffffff" /></div>
            </div>
            <div className="message-content-wrapper">
              <div className="message-bubble typing-bubble">
                <div className="typing-indicator">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-section" id="chat-input-section">
        {isListening && (
          <div className="voice-listening-indicator">
            <div className="pulse-ring"></div>
            <Icon name="mic" size={20} color="#CF6DFC" />
            <span>Listening... {interimTranscript && `"${interimTranscript}"`}</span>
          </div>
        )}
        {uploadedFiles && uploadedFiles.length > 0 && (
          <div className="files-context-indicator">
            <Icon name="fileText" size={16} color="#BDB96A" />
            <span>{uploadedFiles.length} file{uploadedFiles.length > 1 ? 's' : ''} available for AI to reference</span>
          </div>
        )}
        <div className="input-wrapper" id="input-wrapper">
          <textarea
            className="chat-input"
            id="chat-input"
            placeholder={voiceMode ? "Speak your question... (Voice mode active)" : "Ask me anything about your studies..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
          />
          {voiceMode && (
            <button
              className="stop-speaking-btn"
              onClick={handleStopSpeaking}
              title="Stop speaking"
            >
              <Icon name="x" size={20} color="#ffffff" />
            </button>
          )}
          <button
            className="send-btn"
            id="send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            <span className="send-icon"><Icon name="send" size={20} color="#ffffff" /></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
