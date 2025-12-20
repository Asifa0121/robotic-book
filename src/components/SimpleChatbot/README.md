# Simple RAG Chatbot Configuration

The embedded RAG chatbot is integrated into the Docusaurus book and allows users to ask questions about the book content.

## Configuration

The chatbot can be configured through the `docusaurus.config.cjs` file:

```javascript
themeConfig: {
  // ... other config
  simpleChatbot: {
    backendUrl: process.env.BACKEND_URL || 'http://localhost:8000',
  },
}
```

## Environment Variables

- `BACKEND_URL`: The URL of the FastAPI backend service (optional, defaults to 'http://localhost:8000')

## Usage

The chatbot is automatically embedded in the documentation pages and allows users to:
- Ask questions about the book content
- Receive answers from the RAG system
- See sources for the provided answers