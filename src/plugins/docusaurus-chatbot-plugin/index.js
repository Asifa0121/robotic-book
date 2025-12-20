// src/plugins/docusaurus-chatbot-plugin/index.js

const path = require('path');

module.exports = function (context) {
  const { siteConfig } = context;
  const pluginOptions = siteConfig.themeConfig?.chatbot || {};

  return {
    name: 'docusaurus-chatbot-plugin',

    getClientModules() {
      return [path.resolve(__dirname, './client-modules.js')];
    },

    injectHtmlTags() {
      return {
        postBodyTags: [
          `<div id="chatbot-root"></div>`,
        ],
      };
    },

    configureWebpack(config, isServer) {
      if (!isServer) {
        return {
          resolve: {
            alias: {
              '@site/src/components/ChatWidget': path.resolve(__dirname, '../../components/ChatWidget'),
              '@site/src/utils/chatbotAPI': path.resolve(__dirname, '../../utils/chatbotAPI'),
            },
          },
        };
      }
      return {};
    },
  };
};