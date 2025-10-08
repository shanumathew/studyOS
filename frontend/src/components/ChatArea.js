import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';
import geminiService from '../services/gemini';
import '../styles/ChatArea.css';

const ChatArea = ({ setCurrentPage, voiceMode }) => {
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
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {

  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const currentInput = inputValue;
    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Get AI response from Gemini with conversation history
      const response = await geminiService.sendMessage(currentInput, messages);

      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);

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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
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
                <div className="message-text">{message.text}</div>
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
        <div className="input-wrapper" id="input-wrapper">
          <textarea
            className="chat-input"
            id="chat-input"
            placeholder="Ask me anything about your studies..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
          />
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
