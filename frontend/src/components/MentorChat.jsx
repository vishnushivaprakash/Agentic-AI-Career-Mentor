import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, User, Sparkles, Mic } from 'lucide-react';
import './MentorChat.css';

const INITIAL_MESSAGE = [
  {
    id: 1,
    sender: 'mentor',
    text: "Hello! I'm your AI Career Mentor powered by NVIDIA NIM. How can I help you accelerate your career today?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

const QUICK_REPLIES = [
  "I need help with my resume.",
  "Let's do a mock interview.",
  "What skills should I learn next?",
];

const MentorChat = ({ onNavigate }) => {
  const [messages, setMessages] = useState(INITIAL_MESSAGE);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    const newUserMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const apiMessages = [
        { role: 'system', content: 'You are an expert AI Career Mentor. You help users with resume reviews, mock interviews, and career advice. Keep your responses concise, helpful, and professional.' },
        ...updatedMessages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text
        }))
      ];

      const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_NVIDIA_API_KEY}`
        },
        body: JSON.stringify({
          model: 'meta/llama-3.1-8b-instruct',
          messages: apiMessages,
          max_tokens: 500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const aiResponseText = data.choices[0].message.content;

      const aiResponse = {
        id: updatedMessages.length + 2,
        sender: 'mentor',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Failed to fetch response:", error);
      const errorResponse = {
        id: updatedMessages.length + 2,
        sender: 'mentor',
        text: "I'm sorry, I'm having trouble connecting to my neural network right now. Please check your API key or try again later.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (text) => {
    setInputValue(text);
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setInputValue("This is a simulated voice transcription.");
    } else {
      setIsRecording(true);
    }
  };

  return (
    <div className="chat-container container animate-fade-in">
      <header className="chat-header glass-panel">
        <button className="btn-icon" onClick={() => onNavigate('dashboard')}>
          <ArrowLeft size={20} />
        </button>
        <div className="mentor-info">
          <div className="mentor-avatar">
            <Bot size={24} className="icon-primary" />
          </div>
          <div className="mentor-details">
            <h3>System Design Expert</h3>
            <span className="status"><span className="pulse-dot-small"></span> Active Now</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary btn-small">End Session</button>
        </div>
      </header>

      <div className="chat-messages glass-panel">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
            {msg.sender === 'mentor' && (
              <div className="message-avatar mentor">
                <Sparkles size={16} />
              </div>
            )}
            <div className={`message-bubble ${msg.sender}`}>
              <p>{msg.text}</p>
              <span className="timestamp">{msg.timestamp}</span>
            </div>
            {msg.sender === 'user' && (
              <div className="message-avatar user">
                <User size={16} />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper mentor">
             <div className="message-avatar mentor">
                <Sparkles size={16} />
              </div>
            <div className="message-bubble mentor typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-footer">
        {messages.length > 0 && (
          <div className="quick-replies animate-fade-in">
            {QUICK_REPLIES.map((reply, idx) => (
              <button 
                key={idx} 
                className="chip-btn" 
                onClick={() => handleQuickReply(reply)}
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        <form className="chat-input-area glass-panel" onSubmit={handleSendMessage}>
          <button 
            type="button" 
            className={`btn-icon mic-btn ${isRecording ? 'recording' : ''}`} 
            onClick={toggleRecording}
            title="Voice Input"
          >
            <Mic size={22} className={isRecording ? 'icon-accent' : ''} />
          </button>
          
          <input
            type="text"
            className="input-glass"
            placeholder={isRecording ? "Listening..." : "Type your response..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isRecording}
          />
          <button type="submit" className="btn-primary btn-send" disabled={!inputValue.trim() && !isRecording}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default MentorChat;
