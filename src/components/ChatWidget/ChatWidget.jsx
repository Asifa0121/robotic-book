import React, { useState, useEffect, useRef } from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import ChatbotAPI from '@site/src/utils/chatbotAPI';
import './ChatWidget.css';

const ChatWidget = ({ backendUrl = 'http://localhost:8000' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(() => {
    // Try to get session ID from localStorage, or create a new one
    const savedSessionId = localStorage.getItem('chatbot-session-id');
    if (savedSessionId) {
      try {
        // Validate the session ID format
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (uuidRegex.test(savedSessionId)) {
          return savedSessionId;
        }
      } catch (e) {
        console.warn('Invalid session ID found in localStorage, creating new one');
      }
    }

    const newSessionId = crypto.randomUUID();
    localStorage.setItem('chatbot-session-id', newSessionId);
    return newSessionId;
  });

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { colorMode } = useColorMode();

  // Initialize the API service
  const chatbotAPI = new ChatbotAPI(backendUrl);

  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load chat history on component mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await chatbotAPI.getChatHistory(sessionId);
        if (history && history.length > 0) {
          setMessages(history.map(msg => ({
            id: msg.id,
            type: msg.type,
            message: msg.message,
            timestamp: msg.timestamp,
          })));
        }
      } catch (error) {
        console.error('Error loading chat history:', error);
        // Continue without history if there's an error
      }
    };

    if (isOpen) {
      loadHistory();
    }
  }, [isOpen, sessionId, backendUrl]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Toggle chat widget open/close
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  };

  // Handle sending a message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: inputValue,
      timestamp: new Date().toISOString(),
    };

    // Add user message to the chat
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const data = await chatbotAPI.askQuestion(userMessage.message, sessionId);

      // Add bot response to the chat
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        message: data.answer,
        sources: data.sources || [],
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle highlighting text and sending it as context
  const handleHighlightedText = async (highlightedText) => {
    if (!highlightedText.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      message: `Based on this text: "${highlightedText}", `,
      timestamp: new Date().toISOString(),
    };

    // Add user message with highlighted context to the chat
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const data = await chatbotAPI.askWithHighlightedText(
        `Based on this text: "${highlightedText}", `,
        highlightedText,
        sessionId
      );

      // Add bot response to the chat
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        message: data.answer,
        sources: data.sources || [],
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending highlighted text:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        message: 'Sorry, I encountered an error processing the highlighted text. Please try again.',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Add event listener for text selection
  useEffect(() => {
    let highlightButton = null;

    const handleTextSelection = () => {
      // Remove any existing button
      if (highlightButton && document.body.contains(highlightButton)) {
        document.body.removeChild(highlightButton);
        highlightButton = null;
      }

      const selectedText = window.getSelection().toString().trim();
      if (selectedText && selectedText.length > 10) { // Only trigger for meaningful selections
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();

          // Show a small button near the selection to send highlighted text
          highlightButton = document.createElement('button');
          highlightButton.textContent = 'Ask AI';
          highlightButton.style.position = 'fixed';
          highlightButton.style.left = `${rect.left}px`;
          highlightButton.style.top = `${rect.top - 35}px`;
          highlightButton.style.zIndex = '10000';
          highlightButton.style.background = colorMode === 'dark' ? '#007cba' : '#007cba';
          highlightButton.style.color = 'white';
          highlightButton.style.border = 'none';
          highlightButton.style.borderRadius = '4px';
          highlightButton.style.padding = '6px 12px';
          highlightButton.style.fontSize = '14px';
          highlightButton.style.cursor = 'pointer';
          highlightButton.style.boxShadow = '0 2px 6px rgba(0,0,0,0.2)';
          highlightButton.style.fontWeight = '500';

          // Add hover effect
          highlightButton.onmouseenter = () => {
            highlightButton.style.opacity = '0.9';
          };
          highlightButton.onmouseleave = () => {
            highlightButton.style.opacity = '1';
          };

          highlightButton.onclick = () => {
            handleHighlightedText(selectedText);
            if (document.body.contains(highlightButton)) {
              document.body.removeChild(highlightButton);
              highlightButton = null;
            }
          };

          document.body.appendChild(highlightButton);

          // Remove the button after a delay if not clicked
          setTimeout(() => {
            if (highlightButton && document.body.contains(highlightButton)) {
              document.body.removeChild(highlightButton);
              highlightButton = null;
            }
          }, 5000);
        }
      }
    };

    document.addEventListener('mouseup', handleTextSelection);
    return () => {
      document.removeEventListener('mouseup', handleTextSelection);
      if (highlightButton && document.body.contains(highlightButton)) {
        document.body.removeChild(highlightButton);
      }
    };
  }, [sessionId, backendUrl, isLoading, colorMode]);

  return (
    <>
      {/* Chat widget toggle button */}
      <button
        className={`chat-widget-toggle ${isOpen ? 'open' : ''}`}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H17L14.25 20.75C14.0675 20.9937 13.8128 21.1708 13.5227 21.2547C13.2326 21.3386 12.9229 21.3249 12.638 21.2157C12.3531 21.1065 12.1093 20.9077 11.9428 20.6478C11.7763 20.3879 11.6969 20.0829 11.715 19.775V17H5C4.46957 17 3.96086 16.7893 3.58579 16.4142C3.21071 16.0391 3 15.5304 3 15V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H15C15.5304 3 16.0391 3.21071 16.4142 3.58579C16.7893 3.96086 17 4.46957 17 5V13.225C17.0037 13.3746 16.9769 13.5234 16.9208 13.6618C16.8647 13.8002 16.7807 13.9249 16.674 14.027L14.06 16.373C13.9533 16.4751 13.8255 16.5526 13.6848 16.5993C13.544 16.646 13.3935 16.6606 13.244 16.642H13.243L12.757 16.585C12.6065 16.5664 12.456 16.5518 12.3152 16.5051C12.1745 16.4584 12.0467 16.3809 11.94 16.279L9.326 14.073C9.21927 13.9709 9.13532 13.8462 9.0792 13.7078C9.02308 13.5694 8.99628 13.4206 9 13.271V5C9 4.46957 8.78929 3.96086 8.41421 3.58579C8.03914 3.21071 7.53043 3 7 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V15C3 15.5304 3.21071 16.0391 3.58579 16.4142C3.96086 16.7893 4.46957 17 5 17H7V18.729C7.00372 18.8786 7.03052 19.0274 7.08664 19.1658C7.14276 19.3042 7.22671 19.4289 7.33343 19.531C7.44015 19.6331 7.56793 19.7106 7.70867 19.7573C7.84942 19.804 7.99993 19.8186 8.14943 19.8L10.76 19.615C10.9095 19.6014 11.0505 19.5546 11.174 19.478C11.2975 19.4014 11.4002 19.297 11.475 19.171L14.089 16.825C14.1638 19.703 14.2666 19.579 14.39 19.497C14.5134 19.415 14.6505 19.359 14.795 19.334L17.41 18.873C17.5505 18.848 17.6905 18.854 17.824 18.891C17.9575 18.928 18.0815 18.995 18.19 19.087C18.2985 19.179 18.389 19.294 18.456 19.425C18.523 19.556 18.565 19.701 18.58 19.85V21C18.58 21.2652 18.6852 21.5196 18.8739 21.7084C19.0626 21.8971 19.317 21.9999 19.58 22C19.843 22.0001 20.0974 21.8973 20.2861 21.7086C20.4748 21.5199 20.58 21.2655 20.58 21V15C20.58 14.7348 20.4748 14.4804 20.2861 14.2916C20.0974 14.1029 19.843 14.0001 19.58 14L18 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Chat widget container */}
      {isOpen && (
        <div className={`chat-widget ${colorMode}`}>
          <div className="chat-header">
            <h3>AI Assistant</h3>
            <p>Ask me anything about Physical AI & Humanoid Robotics</p>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <p>Hello! I'm your AI assistant for Physical AI & Humanoid Robotics.</p>
                <p>Ask me questions about the content or highlight text to get specific answers.</p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`chat-message ${message.type}`}
                >
                  <div className="message-content">
                    {message.type === 'bot' && message.sources && message.sources.length > 0 && (
                      <div className="message-sources">
                        <strong>Sources:</strong>
                        <ul>
                          {message.sources.slice(0, 3).map((source, index) => (
                            <li key={index}>{source}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p>{message.message}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="chat-message bot">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-form" onSubmit={handleSendMessage}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question about the content..."
              disabled={isLoading}
              className="chat-input"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="chat-send-button"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;