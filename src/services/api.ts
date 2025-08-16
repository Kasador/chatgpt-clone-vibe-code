import { Message } from '../types';

// Configuration
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3001' // Development
  : 'https://your-production-api.com'; // Production - update this when you deploy

export interface ApiResponse {
  success: boolean;
  message: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model?: string;
  timestamp?: string;
}

export interface ApiError {
  error: string;
  message: string;
  details?: any[];
}

/**
 * Send a message to the AI backend
 * @param message - The user's message
 * @param conversationHistory - Previous conversation messages
 * @returns Promise with AI response
 */
export const sendMessageToAI = async (
  message: string,
  conversationHistory: Message[] = []
): Promise<string> => {
  try {
    // Prepare conversation history in the format expected by backend
    const historyFormatted = conversationHistory.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    console.log('📤 Sending message to backend:', { message, historyCount: historyFormatted.length });

    const response = await fetch(`${API_BASE_URL}/api/chat/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory: historyFormatted,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorData = data as ApiError;
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    const successData = data as ApiResponse;
    console.log('✅ Received response from backend');
    
    if (successData.usage) {
      console.log(`📊 Token usage: ${successData.usage.totalTokens} total`);
    }

    return successData.message;

  } catch (error) {
    console.error('❌ API Error:', error);

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to the server. Please check your internet connection and try again.');
    }

    // Handle timeout errors
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }

    // Re-throw with original message for known errors
    throw error;
  }
};

/**
 * Check if the backend is healthy and properly configured
 * @returns Promise with health status
 */
export const checkBackendHealth = async (): Promise<{ healthy: boolean; configured: boolean }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/health`);
    
    if (!response.ok) {
      return { healthy: false, configured: false };
    }

    const data = await response.json();
    return {
      healthy: true,
      configured: data.openaiConfigured || false,
    };
  } catch (error) {
    console.error('Backend health check failed:', error);
    return { healthy: false, configured: false };
  }
};
