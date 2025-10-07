# CodeMate AI

Minimal, GitHub-ready AI coding assistant (React + Express) that uses the OpenAI API for code generation and explanations.
Designed for easy publishing to GitHub. No Firebase — set your OPENAI_API_KEY in server/.env before running.

## Quickstart (dev)
1. Server:
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run dev
   ```
2. Client:
   ```bash
   cd client
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## Deploy
- Push to GitHub. Deploy the client to Vercel/Netlify and server to Cloud Run/Heroku. Set `OPENAI_API_KEY` on the server host.

## License
MIT
