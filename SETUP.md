# ChatGPT Clone - Setup Instructions

This guide will help you set up and run the ChatGPT Clone with real OpenAI integration.

## Prerequisites

- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)
- Expo CLI installed (`npm install -g @expo/cli`)

## Quick Start

### 1. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Add your OpenAI API key to `.env`:**
   ```env
   OPENAI_API_KEY=sk-your-actual-openai-api-key-here
   PORT=3001
   NODE_ENV=development
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=50
   ALLOWED_ORIGINS=http://localhost:8081,exp://192.168.18.228:8081
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   🚀 Server running on port 3001
   📝 Environment: development
   🔗 Health check: http://localhost:3001/health
   ```

### 2. Frontend Setup

1. **Open a new terminal and navigate to the project root:**
   ```bash
   cd ../
   ```

2. **Start the React Native app:**
   ```bash
   npm start
   ```

3. **Test the app:**
   - Scan the QR code with Expo Go on your phone
   - Or press `i` for iOS simulator, `a` for Android emulator
   - You should see "✅ Connected" in the welcome screen if everything is working

## Testing the Integration

### 1. Health Check
Visit http://localhost:3001/health in your browser. You should see:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "environment": "development"
}
```

### 2. Chat Health Check
Visit http://localhost:3001/api/chat/health. You should see:
```json
{
  "status": "OK",
  "openaiConfigured": true,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 3. Test API with curl
```bash
curl -X POST http://localhost:3001/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, AI!"}'
```

## Common Issues & Solutions

### ❌ "Backend Offline"
- Make sure the backend server is running on port 3001
- Check if there are any errors in the backend terminal

### ❌ "OpenAI Not Configured"
- Verify your OpenAI API key is correctly set in `backend/.env`
- Make sure the API key starts with `sk-`
- Check that you have billing set up on your OpenAI account

### ❌ "Network request failed"
- If testing on a real device, make sure your phone and computer are on the same network
- Update the `ALLOWED_ORIGINS` in `backend/.env` to include your actual IP address

### ❌ CORS errors
- Add your frontend origin to `ALLOWED_ORIGINS` in `backend/.env`
- Restart the backend server after making changes

## Production Deployment

When you're ready to deploy to production:

1. **Backend:**
   - Set `NODE_ENV=production` 
   - Use a process manager like PM2
   - Set up HTTPS with a reverse proxy (nginx)
   - Update `ALLOWED_ORIGINS` with your production domains

2. **Frontend:**
   - Update the `API_BASE_URL` in `src/services/api.ts`
   - Build and deploy using Expo EAS Build

## API Usage & Costs

- The app uses OpenAI's GPT-3.5-turbo model
- Typical cost: ~$0.002 per 1,000 tokens
- Rate limited to 50 requests per 15 minutes per IP
- Conversation history is included for context (uses more tokens)

## Security Notes

- Never commit your `.env` file with real API keys
- The backend includes rate limiting and input validation
- Consider adding authentication for production use
- Monitor your OpenAI usage and costs regularly

## Need Help?

If you run into issues:
1. Check the console logs in both frontend and backend
2. Verify all environment variables are set correctly
3. Test the API endpoints directly with curl
4. Make sure all npm dependencies are installed

Happy chatting! 🤖✨
