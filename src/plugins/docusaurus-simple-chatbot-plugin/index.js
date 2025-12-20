// src/plugins/docusaurus-simple-chatbot-plugin/index.js

const path = require('path');

module.exports = function (context) {
  const { siteConfig } = context;
  const pluginOptions = siteConfig.themeConfig?.simpleChatbot || {};

  return {
    name: 'docusaurus-simple-chatbot-plugin',

    getClientModules() {
      return [path.resolve(__dirname, './client-modules.js')];
    },

    configureWebpack(config, isServer) {
      if (!isServer) {
        return {
          resolve: {
            alias: {
              '@site/src/components/SimpleChatbot': path.resolve(__dirname, '../../components/SimpleChatbot'),
            },
          },
        };
      }
      return {};
    },
  };
};