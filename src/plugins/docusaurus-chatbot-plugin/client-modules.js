// src/plugins/docusaurus-chatbot-plugin/client-modules.js

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import { createRoot } from 'react-dom/client';
import React from 'react';
import ChatWidget from '@site/src/components/ChatWidget/ChatWidget';

if (ExecutionEnvironment.canUseDOM) {
  // Wait for the DOM to be ready
  const renderChatbot = () => {
    // Find or create the chatbot root element
    let chatbotRoot = document.getElementById('chatbot-root');

    if (!chatbotRoot) {
      chatbotRoot = document.createElement('div');
      chatbotRoot.id = 'chatbot-root';
      document.body.appendChild(chatbotRoot);
    }

    // Get backend URL from site config or use default
    // Access the site config through the global Docusaurus object
    const siteConfig = window.__DOCUSAURUS__;
    const backendUrl = siteConfig?.siteConfig?.themeConfig?.chatbot?.backendUrl || 'http://localhost:8000';

    // Create the React root and render the ChatWidget
    const root = createRoot(chatbotRoot);
    root.render(
      <ChatWidget backendUrl={backendUrl} />
    );
  };

  // Try to render immediately if DOM is already loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderChatbot);
  } else {
    renderChatbot();
  }
}