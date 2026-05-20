# Extensio.ai

Extensio.ai is a full-stack AI SaaS platform for generating production-ready Chrome extensions using natural language prompts.

## Features

- AI-powered Chrome extension generation with Gemini API
- Manifest V3 compatible extension packaging
- Downloadable ZIP artifacts
- Dashboard for viewing, searching, deleting, and rebuilding generated extensions
- Syntax validation and security sanitization before packaging
- Cyberpunk / dark UI built with React, Tailwind CSS, Vite, and Monaco Editor

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB
- AI Model: Google Gemini API
- Packaging: archiver
- Editor: Monaco Editor
- Icons: Lucide React

## Setup

1. Clone or open this repository in your workspace.
2. Copy `.env.example` to `.env` and update values.
3. Install dependencies for both server and client.

```bash
cd server
npm install
cd ../client
npm install
```

4. Start the backend and frontend in separate terminals.

```bash
cd server
npm run dev

cd ../client
npm run dev
```

5. Open the Vite URL shown in the terminal.

## Docker setup

You can run the full application with Docker Compose for a production-style local environment.

```bash
docker compose up --build
```

The backend will be available on `http://localhost:4000` and the frontend will be available on `http://localhost:4173`.

> Make sure `.env` is present before running Docker Compose.

## Project Structure

- `server/` - Express API, AI generation, MongoDB models, ZIP packaging
- `client/` - React app, Tailwind styling, pages, Monaco code preview

## API Endpoints

- `POST /api/extensions` - Generate a new extension
- `GET /api/extensions` - List generated extensions
- `GET /api/extensions/:id` - Get extension details
- `POST /api/extensions/:id/rebuild` - Regenerate an existing extension
- `DELETE /api/extensions/:id` - Delete an extension
- `GET /api/extensions/:id/download` - Download extension ZIP

## Notes

- The app is designed to keep generated ZIPs in `server/tmp/` temporarily.
- Use strong prompt engineering to enforce valid JSON-only AI output.
- The backend validates manifest schema and JavaScript syntax before zipping.
