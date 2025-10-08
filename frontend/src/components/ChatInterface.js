import React, { useState, useRef, useEffect } from 'react';
import '../styles/ChatInterface.css';

const ChatInterface = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', text: 'Hello! I\'m your AI assistant. I can help you control the UI. Try saying "Show analytics" or "Change theme".' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputValue
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response (will be replaced with actual API call)
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        text: `I received your command: "${inputValue}". I'll help you with that!`
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        className={`chat-toggle-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        id="chat-toggle-btn"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      <div className={`chat-interface ${isOpen ? 'open' : ''}`} id="chat-interface">
        <div className="chat-header" id="chat-header">
          <div className="chat-header-left">
            <div className="ai-avatar">🤖</div>
            <div className="chat-header-info">
              <h4>AI Assistant</h4>
              <span className="status">Online</span>
            </div>
          </div>
          <button className="minimize-btn" onClick={() => setIsOpen(false)}>−</button>
        </div>

        <div className="chat-messages" id="chat-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.type}`}
              id={`message-${message.id}`}
            >
              {message.type === 'ai' && <div className="message-avatar">🤖</div>}
              <div className="message-bubble">
                {message.text}
              </div>
              {message.type === 'user' && <div className="message-avatar">👤</div>}
            </div>
          ))}
          {isTyping && (
            <div className="message ai">
              <div className="message-avatar">🤖</div>
              <div className="message-bubble typing">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-container" id="chat-input-container">
          <div className="quick-actions" id="quick-actions">
            <button className="quick-action-btn" onClick={() => setInputValue('Show dashboard')}>
              📊 Dashboard
            </button>
            <button className="quick-action-btn" onClick={() => setInputValue('Show tasks')}>
              ✅ Tasks
            </button>
            <button className="quick-action-btn" onClick={() => setInputValue('Show analytics')}>
              📈 Analytics
            </button>
          </div>
          <div className="chat-input-wrapper">
            <textarea
              className="chat-input"
              id="chat-input"
              placeholder="Type your command here..."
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
              ➤
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatInterface;
