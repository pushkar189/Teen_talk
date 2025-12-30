require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/TeenTalk';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Simple rule-based chatbot responses
const responses = {
  greetings: [
    "Hello! I'm here to listen and support you. How are you feeling today?",
    "Hi there! I'm here to listen and support you. How are you doing?",
    "Hey! I'm here to focus on you and your feelings. How are you doing today?"
  ],
  sadness: [
    "I'm sorry to hear you're feeling sad. Would you like to talk about what's making you feel this way?",
    "It's okay to feel sad sometimes. Would you like to share what's on your mind?",
    "I'm here to listen if you want to talk about what's making you feel sad."
  ],
  anxiety: [
    "Anxiety can be really challenging. Would you like to share what's making you feel anxious?",
    "I understand anxiety can be overwhelming. Would you like to talk about what's causing it?",
    "It's okay to feel anxious. I'm here to listen if you want to talk about it."
  ],
  help: [
    "I'm here to listen and support you. If you're in immediate crisis, please contact emergency services. Otherwise, I'm here to talk about what's going on.",
    "I'm here to help. If you're in crisis, please call emergency services. Otherwise, I'm here to listen and support you.",
    "You're not alone. If you're in immediate danger, please call emergency services. Otherwise, I'm here to talk with you."
  ],
  thanks: [
    "You're welcome. Remember, I'm here whenever you need to talk.",
    "I'm glad I could help. Don't hesitate to reach out if you need to talk again.",
    "You're welcome. I'm always here to listen and support you."
  ],
  default: [
    "I'm here to listen and support you. Could you tell me more about how you're feeling?",
    "I understand. Would you like to share more about what's on your mind?",
    "I'm here to listen. Feel free to share what you're comfortable with."
  ]
};

// Function to get a random response from an array
function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

// Function to determine the appropriate response
function getChatbotResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.match(/\b(hello|hi|hey|greetings)\b/)) {
    return getRandomResponse(responses.greetings);
  }
  if (lowerMessage.match(/\b(sad|unhappy|depressed|down)\b/)) {
    return getRandomResponse(responses.sadness);
  }
  if (lowerMessage.match(/\b(anxious|worried|nervous|stressed)\b/)) {
    return getRandomResponse(responses.anxiety);
  }
  if (lowerMessage.match(/\b(help|emergency|crisis|suicidal)\b/)) {
    return getRandomResponse(responses.help);
  }
  if (lowerMessage.match(/\b(thank|thanks|appreciate)\b/)) {
    return getRandomResponse(responses.thanks);
  }
  
  return getRandomResponse(responses.default);
}

// API Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log('Received message:', message);
    
    // Get response from our chatbot
    const response = getChatbotResponse(message);
    
    console.log('Chatbot response:', response);

    res.json({ response });
  } catch (error) {
    console.error('Detailed error:', error);
    res.status(500).json({ 
      error: 'An error occurred while processing your request',
      details: error.message 
    });
  }
});

// Export the Express API
module.exports = app; 