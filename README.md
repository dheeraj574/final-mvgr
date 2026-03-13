<div align="center">
  <img src="./logo.png" alt="Pikachu AI Logo" width="120" />
  <h1>Pikachu AI Resource Platform</h1>
  <p>AI-powered academic resource platform for students to explore notes, PYQs, summaries, search, uploads, and exam-focused study flows.</p>
</div>

## Overview

Pikachu AI Resource Platform is a full-stack student resource portal built with React, Vite, Express, and SQLite. It combines resource discovery, AI assistance, and exam preparation tools into one dashboard-style application.

The project includes:

- a React frontend
- an Express backend
- SQLite for local structured data
- Gemini-powered AI features through server-side API routes
- demo authentication for quick access
- UI deterrents for copying, printing, and casual screenshots

## Features

- Demo login flow with branded landing page
- Dashboard with study stats and recommendations
- Subject-wise resource browsing
- Resource library with filters
- PYQ finder
- AI semantic search
- AI summarizer
- Doubt-solving chat
- Exam mode for high-priority preparation
- Upload resource flow
- Profile and bookmarks pages

## Security / Protection Layer

The app includes deterrent-style protection features for shared academic content:

- dynamic watermarking using the logged-in email and current date
- blur overlay when the tab or window loses focus
- disabled right-click
- disabled normal-page text copying
- blocked shortcuts for developer tools and common save/print actions
- print lock that hides page content and shows a warning

Important:
These are deterrents, not absolute protection. No browser-only solution can fully prevent screenshots or determined extraction.

## Tech Stack

- Frontend: React 19, Vite, TypeScript, Tailwind CSS, Framer Motion
- Backend: Express, TypeScript
- Database: SQLite with `better-sqlite3`
- AI: Google Gemini via `@google/genai`
- Charts: Recharts

```

## Prerequisites

- Node.js 20.x recommended
- npm
- Gemini API key

## Environment Variables

Create a local `.env` file if needed and set:

```env
GEMINI_API_KEY=your_gemini_api_key
```

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```

What they do:

- `npm run dev`: starts the Express + Vite development server
- `npm run build`: builds the frontend for production
- `npm start`: starts the production Node server
- `npm run lint`: runs TypeScript type checking

## Production Notes

- The frontend is built into `dist/`
- In production, Express serves the built frontend and API routes from the same service
- Gemini requests are handled server-side, so the API key is not exposed in the browser bundle

## Railway Deployment

This project can be deployed to Railway as a single web service.

### Railway Setup

1. Push the project to GitHub.
2. Create or open a Railway project.
3. Deploy from GitHub repository.
4. Set the following:

```text
Build Command: npm install && npm run build
Start Command: npm start
```

5. Add environment variable:

```text
GEMINI_API_KEY=your_actual_key
```

6. Generate a public domain in Railway networking settings.

### Railway Notes

- The app already supports `process.env.PORT`
- SQLite works for demos, testing, and academic submissions
- For persistent production data, use a Railway volume or move to a managed database

## Database Behavior

On startup, the app:

- creates SQLite tables if they do not exist
- seeds resources from `resources_dataset.csv`
- seeds PYQs from `pyq_topics_dataset.csv`

This makes the app usable immediately in local and demo environments.

## Demo Login

The app currently uses demo authentication.

Demo account:

```text
Email: demo@pikachuai.edu
Password: demo123
```

## Build Verification

Recommended before deployment:

```bash
npm run lint
npm run build
```

## Limitations

- SQLite is suitable for demo-style hosting, but not ideal for heavy multi-user production
- Browser-side content protection is limited and cannot fully stop determined users
- Large frontend bundle warning may appear during build, but it does not block deployment

## Future Improvements

- persistent cloud database
- real authentication system
- role-based access control
- better reduced-motion accessibility support
- code splitting for smaller frontend bundle size

## License

This project is intended for academic/demo use unless you define a different license for your repository.
