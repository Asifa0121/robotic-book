// src/utils/chatbotAPI.js

class ChatbotAPI {
  constructor(baseURL = 'http://localhost:8000') {
    this.baseURL = baseURL;
  }

  async askQuestion(question, sessionId, userId = null) {
    try {
      const response = await fetch(`${this.baseURL}/chatbot/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question,
          session_id: sessionId,
          user_id: userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error asking question:', error);
      throw error;
    }
  }

  async askWithHighlightedText(question, highlightedText, sessionId, userId = null) {
    try {
      const response = await fetch(`${this.baseURL}/chatbot/ask-highlighted`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question,
          highlighted_text: highlightedText,
          session_id: sessionId,
          user_id: userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error asking with highlighted text:', error);
      throw error;
    }
  }

  async getChatHistory(sessionId, userId = null) {
    try {
      const params = new URLSearchParams({ session_id: sessionId });
      if (userId) {
        params.append('user_id', userId);
      }

      const response = await fetch(`${this.baseURL}/chatbot/history?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting chat history:', error);
      throw error;
    }
  }

  // Method to create a new session ID
  createSessionId() {
    return crypto.randomUUID();
  }
}

export default ChatbotAPI;