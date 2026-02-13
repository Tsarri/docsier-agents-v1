# Docsier Agent Dashboard

## Overview

The Docsier Agent Dashboard is a React-based web application for managing AI-powered legal document processing. It provides an interface for three specialized agents:

- **Agente Secretaria** - Deadline extraction and tracking
- **Agente Archivista** - Document classification and entity extraction
- **SmartContext** - Business analytics and strategic insights

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- Supabase (authentication)

## Setup

### Prerequisites

- Node.js 18+ and npm
- Backend API running (rag-mcp-server)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file and configure
cp .env.example .env

# Start development server
npm run dev
```

The app runs on `http://localhost:8081` by default.

### Environment Variables

Configure these in your `.env` file:

```
VITE_API_BASE_URL=http://localhost:8000
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_WEBSITE_URL=http://localhost:8080
```

## Development

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Authentication Flow

1. Users authenticate via the landing page (`VITE_WEBSITE_URL`)
2. On successful login, they're redirected to this dashboard with an auth token
3. The dashboard validates the token and establishes a session
4. Logout redirects back to the landing page
