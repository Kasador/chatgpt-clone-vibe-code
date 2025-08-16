const OpenAI = require('openai');
const { validationResult } = require('express-validator');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Send a message to OpenAI and get a response
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const sendMessage = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation error',
        details: errors.array(),
      });
    }

    const { message, conversationHistory = [] } = req.body;

    // Prepare messages for OpenAI
    const messages = [
      {
        role: 'system',
        content: 'You are a helpful AI assistant. Provide clear, concise, and helpful responses to user questions. Be conversational and friendly while staying professional.',
      },
      // Include conversation history if provided
      ...conversationHistory.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      })),
      // Add the new user message
      {
        role: 'user',
        content: message,
      },
    ];

    // Call OpenAI API
    console.log('📤 Sending request to OpenAI...');
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      max_tokens: 1000,
      temperature: 0.7,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    });

    const aiResponse = completion.choices[0]?.message?.content;

    if (!aiResponse) {
      throw new Error('No response received from OpenAI');
    }

    console.log('✅ Received response from OpenAI');

    // Send response
    res.json({
      success: true,
      message: aiResponse.trim(),
      usage: {
        promptTokens: completion.usage?.prompt_tokens || 0,
        completionTokens: completion.usage?.completion_tokens || 0,
        totalTokens: completion.usage?.total_tokens || 0,
      },
      model: completion.model,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('❌ OpenAI API Error:', error);
    
    // Handle specific OpenAI errors
    if (error.code === 'insufficient_quota') {
      return res.status(402).json({
        error: 'API quota exceeded',
        message: 'The OpenAI API quota has been exceeded. Please check your billing.',
      });
    }

    if (error.code === 'invalid_api_key') {
      return res.status(401).json({
        error: 'Invalid API key',
        message: 'The OpenAI API key is invalid or missing.',
      });
    }

    if (error.code === 'model_not_found') {
      return res.status(400).json({
        error: 'Model not found',
        message: 'The requested OpenAI model is not available.',
      });
    }

    // Pass error to error handler middleware
    next(error);
  }
};

/**
 * Health check for OpenAI service
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const healthCheck = async (req, res, next) => {
  try {
    // Simple check to see if API key is configured
    const hasApiKey = !!process.env.OPENAI_API_KEY;
    
    res.json({
      status: 'OK',
      openaiConfigured: hasApiKey,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendMessage,
  healthCheck,
};
