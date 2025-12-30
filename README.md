# TeenTalk - AI-Powered Mental Health Support Chatbot

TeenTalk is an AI-powered therapy chatbot designed to provide mental health support and resources. It offers empathetic listening and helpful responses while maintaining professional boundaries.

## Features

- AI-powered empathetic responses
- Modern, responsive chat interface
- Privacy-focused design
- Access to mental health resources
- Real-time chat functionality

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- OpenAI API key

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/teentalk
   OPENAI_API_KEY=your_openai_api_key_here
   JWT_SECRET=your_jwt_secret_here
   ```
4. Start MongoDB
5. Run the application:
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

## Security and Privacy

- All conversations are processed securely
- No personal data is stored permanently
- Regular security updates and monitoring
- Clear disclaimers about the limitations of AI support

## Important Note

This chatbot is not a replacement for professional mental health services. It is designed to provide support and resources, but users in crisis should contact emergency services or professional help.

## License

MIT License
