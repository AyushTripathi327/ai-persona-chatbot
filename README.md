# AI Persona Chatbot

A multi-persona chatbot where users can interact with different AI characters. Each persona has its own personality and responds differently based on its system prompt.
**Live Demo:** https://ai-persona-chatbot-nm3r.onrender.com/
## Available Personas

- **Father:** Practical and disciplined advice.
- **Mother:** Caring and supportive responses.
- **Doctor:** General health information.
- **Motivator:** Encouragement and motivation.
- **Study Buddy:** Learning support and help with doubts.

## Features

- Chat with five different AI personas.
- Separate conversation history for each persona.
- Switch between personas without losing previous conversations during the active session.
- Typing indicator while the AI generates a response.
- Clear the current conversation.
- Responsive chat interface.
- Backend integration with Groq API.
- API key managed through environment variables.

## Tech Stack

HTML, CSS, JavaScript, Node.js, Express.js, Groq API, dotenv.

## How It Works

```text
User Message
     ↓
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
```

The frontend sends the selected persona's system prompt and conversation history to the backend. The backend communicates with Groq and returns the generated response.

The API key stays on the backend instead of being exposed in frontend code.

## Project Structure

```text
AI-Chatbot/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore
```

## Setup

**1. Clone the repository**

```bash
git clone https://github.com/AyushTripathi327/ai-persona-chatbot.git
cd ai-persona-chatbot
```

**2. Install dependencies**

```bash
npm install
```

**3. Create a `.env` file**

Add your Groq API key:

```env
GROQ_API_KEY=your_api_key_here
```

**4. Start the server**

```bash
npm start
```

**5. Open the application**

Visit [http://localhost:3000](http://localhost:3000).

## Note

The Doctor persona provides general health information and should not replace professional medical advice.

## Future Improvements

- Permanent conversation storage.
- User authentication.
- Streaming AI responses.
- Markdown support.
- Online deployment.

## Author

**Ayush Tripathi**

[GitHub](https://github.com/AyushTripathi327) · [LinkedIn](https://www.linkedin.com/in/ayush-tripathi-6060b7231/)
