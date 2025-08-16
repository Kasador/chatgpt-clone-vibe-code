const express = require('express');
const router = express.Router();

const { sendMessage, healthCheck } = require('../controllers/chatController');
const { validateChatMessage } = require('../middleware/validation');

/**
 * POST /api/chat/message
 * Send a message to the AI and get a response
 */
router.post('/message', validateChatMessage, sendMessage);

/**
 * GET /api/chat/health
 * Health check for the chat service
 */
router.get('/health', healthCheck);

module.exports = router;
