# ChatGPT Clone Backend

A secure Express.js backend server that integrates with OpenAI's GPT API to power the ChatGPT Clone mobile app.

## Features

- 🔐 **Secure API**: Rate limiting, CORS protection, input validation
- 🤖 **OpenAI Integration**: GPT-3.5-turbo chat completions
- 📝 **Conversation History**: Maintains context across messages
- ⚡ **Performance**: Compression, optimized middleware
- 🛡️ **Error Handling**: Comprehensive error handling and logging
- 🔧 **Environment Config**: Secure environment variable management

## Security Features

- **Rate Limiting**: 50 requests per 15 minutes per IP
- **CORS Protection**: Configurable allowed origins
- **Input Validation**: Sanitized and validated inputs
- **Helmet Security**: Standard security headers
- **Error Handling**: Secure error messages without sensitive data leak

## API Endpoints

### POST `/api/chat/message`
Send a message to OpenAI and get a response.

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Previous user message"
    },
    {
      "role": "assistant", 
      "content": "Previous AI response"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Hello! I'm doing well, thank you for asking...",
  "usage": {
    "promptTokens": 25,
    "completionTokens": 15,
    "totalTokens": 40
  },
  "model": "gpt-3.5-turbo",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### GET `/api/chat/health`
Check the health status of the chat service.

### GET `/health`
General server health check.

## Installation & Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-openai-api-key-here
   PORT=3001
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   # Development with auto-restart
   npm run dev
   
   # Production
   npm start
   ```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3001 |
| `NODE_ENV` | Environment (development/production) | development |
| `OPENAI_API_KEY` | OpenAI API key | Required |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds | 900000 (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 50 |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins | localhost:8081 |

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   └── chatController.js    # OpenAI API integration
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling middleware
│   │   └── validation.js        # Input validation
│   ├── routes/
│   │   └── chat.js              # Chat API routes
│   └── server.js                # Main server file
├── .env.example                 # Environment template
├── package.json
└── README.md
```

## Error Handling

The API handles various error scenarios:

- **Validation Errors**: Invalid input data
- **Rate Limiting**: Too many requests
- **OpenAI API Errors**: API quota, invalid key, etc.
- **CORS Errors**: Unauthorized origins
- **Server Errors**: Internal server issues

All errors return structured JSON responses with appropriate HTTP status codes.

## Development

```bash
# Start with auto-restart
npm run dev

# Check health endpoint
curl http://localhost:3001/health

# Test chat endpoint
curl -X POST http://localhost:3001/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, AI!"}'
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a process manager like PM2
3. Set up reverse proxy (nginx)
4. Configure proper CORS origins
5. Set up monitoring and logging

## Security Considerations

- Never commit `.env` file with real API keys
- Use HTTPS in production
- Regularly rotate API keys
- Monitor rate limits and usage
- Set up proper logging for security events
- Consider additional authentication for production use
