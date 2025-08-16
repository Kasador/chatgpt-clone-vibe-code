const { body } = require('express-validator');

/**
 * Validation for chat message endpoint
 */
const validateChatMessage = [
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 1, max: 4000 })
    .withMessage('Message must be between 1 and 4000 characters')
    .escape(),
  
  body('conversationHistory')
    .optional()
    .isArray()
    .withMessage('Conversation history must be an array')
    .custom((history) => {
      if (history.length > 20) {
        throw new Error('Conversation history cannot exceed 20 messages');
      }
      
      // Validate each message in history
      for (const msg of history) {
        if (!msg.role || !['user', 'assistant'].includes(msg.role)) {
          throw new Error('Each message must have a valid role (user or assistant)');
        }
        if (!msg.content || typeof msg.content !== 'string') {
          throw new Error('Each message must have content');
        }
        if (msg.content.length > 4000) {
          throw new Error('Each message content cannot exceed 4000 characters');
        }
      }
      
      return true;
    }),
];

module.exports = {
  validateChatMessage,
};
