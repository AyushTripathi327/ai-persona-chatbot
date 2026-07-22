AI Chatbot

A multi-persona chatbot where users can chat with different AI characters. Each persona has its own personality and responds differently based on its system prompt.

The chatbot currently includes five personas:

Father – Practical and disciplined advice
Mother – Caring and supportive responses
Doctor – General health guidance
Motivator – Encouragement and motivation
Study Buddy – Helps with learning and doubts
Features:
Chat with different AI personas
Each persona has its own conversation history
Switch between personas without losing previous conversations
Responsive chat interface
Backend API to communicate with the Groq API
API key stored using environment variables
Tech Stack
HTML
CSS
JavaScript
Node.js
Express.js
Groq API
dotenv
How It Works

The user selects a persona and sends a message from the frontend.

Frontend
   ↓
POST /api/chat
   ↓
Node.js + Express
   ↓
Groq API
   ↓
AI Response
   ↓
Frontend

The frontend sends the selected persona's system prompt and conversation history to the backend. The backend then sends the request to the Groq API and returns the response to the frontend.

The backend is used to keep the API key out of the frontend code.

Project Structure
AI-Chatbot/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore
Setup
1. Install the dependencies
npm install
2. Create a .env file

Add your Groq API key:

GROQ_API_KEY=your_api_key_here
3. Start the server
node server.js
4. Open the application

Open:
http://localhost:3000
Note:
The Doctor persona provides general health information and should not be used as a replacement for professional medical advice.

Future Improvements:
Save conversations permanently
Add user authentication
Add streaming responses
Add markdown support for AI responses
Deploy the application online
