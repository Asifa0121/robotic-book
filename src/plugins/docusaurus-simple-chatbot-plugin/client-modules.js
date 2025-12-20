// src/plugins/docusaurus-simple-chatbot-plugin/client-modules.js

import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import { ThemeClassNames } from '@docusaurus/theme-common';

if (ExecutionEnvironment.canUseDOM) {
  // Wait for the DOM to be ready
  window.addEventListener('load', () => {
    // Find all elements where we want to inject the chatbot
    // For this implementation, we'll add it to pages with a specific class
    const contentDivs = document.querySelectorAll(`.${ThemeClassNames.docs.docContainer}, .container, main`);

    if (contentDivs.length > 0) {
      // Add to the first matching container
      const targetDiv = contentDivs[0];

      // Create a wrapper div for the chatbot
      const chatbotWrapper = document.createElement('div');
      chatbotWrapper.id = 'simple-chatbot-wrapper';
      chatbotWrapper.style.marginTop = '2rem';
      chatbotWrapper.style.marginBottom = '2rem';

      // Add a heading
      const heading = document.createElement('h2');
      heading.textContent = 'Ask the AI Assistant';
      heading.style.marginBottom = '1rem';
      heading.style.color = 'var(--ifm-heading-color, inherit)';
      heading.style.fontSize = 'var(--ifm-h2-font-size, 1.5rem)';

      chatbotWrapper.appendChild(heading);
      targetDiv.appendChild(chatbotWrapper);

      // Dynamically import and render the chatbot
      import('@site/src/components/SimpleChatbot/SimpleChatbot').then(
        ({ default: SimpleChatbot }) => {
          // Create a React root and render the component
          const React = require('react');
          const ReactDOM = require('react-dom/client');

          // Get backend URL from site config or use default
          const siteConfig = window.__DOCUSAURUS__;
          const backendUrl = siteConfig?.siteConfig?.themeConfig?.simpleChatbot?.backendUrl || 'http://localhost:8000';

          const root = ReactDOM.createRoot(chatbotWrapper);
          root.render(React.createElement(SimpleChatbot, { backendUrl }));
        }
      );
    }
  });
}