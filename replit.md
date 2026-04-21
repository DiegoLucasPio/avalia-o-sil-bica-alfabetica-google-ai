# Avaliação Pedagógica Inicial S.A

An educational assessment web application for AEE (Special Educational Assistance) teachers to conduct structured pedagogical evaluations with students.

## Architecture

- **Frontend**: React 18 + TypeScript + Tailwind CSS, built with Vite (port 5000)
- **Backend**: Express.js API server (port 3000), proxied via Vite in development
- **Database**: Replit PostgreSQL via Drizzle ORM
- **Language**: Portuguese (Brazilian)

## Project Structure

```
src/                        # React frontend
  App.tsx                   # Main app component with routing logic
  lib/api.ts                # API client (replaces Supabase)
  components/
    Header.tsx              # Assessment header
    IntroForm.tsx           # Initial assessment form
    Menu.tsx                # Question selection menu
    Summary.tsx             # Assessment completion summary
    questions/              # 14 question components (Question1–Question14, with sub-questions)
server/
  index.ts                  # Express server entry point
  routes.ts                 # API routes for assessments and responses
  db.ts                     # Drizzle ORM + PostgreSQL pool
shared/
  schema.ts                 # Drizzle database schema (shared between server and types)
```

## Database Tables

- **assessments** — stores assessment header info (student name, school, teacher, date, type)
- **assessment_responses** — stores per-question responses with JSON data and observations

## API Endpoints

- `POST /api/assessments` — create a new assessment
- `GET /api/assessments` — list all assessments
- `GET /api/assessments/:id` — get one assessment
- `GET /api/assessments/:id/responses` — get all responses for an assessment
- `PUT /api/assessments/:id/responses/:questionNumber` — upsert a question response

## Running

```bash
npm run dev      # starts both Express (port 3000) and Vite (port 5000)
npm run db:push  # push schema changes to database
npm run build    # build for production
```

## Migration Notes

Migrated from Bolt + Supabase to Replit + PostgreSQL. Supabase direct client calls have been replaced with internal Express API calls. The `@supabase/supabase-js` package is no longer used at runtime.
