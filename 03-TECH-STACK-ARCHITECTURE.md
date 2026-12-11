# Technology Stack and Architecture

## 1. Mandatory requirements

The employer requires React, Node.js, TypeScript on both frontend and backend, a relational database, a charting library, and either an LLM provider or a mocked AI implementation.

## 2. Recommended MVP stack

These are recommendations to reduce setup time, not employer-mandated choices.

| Layer | Recommendation | Reason |
|---|---|---|
| Frontend | React + Vite + TypeScript | Fast setup and development |
| Styling | Plain CSS or existing utility CSS | Avoid spending too much time on configuration |
| Charts | Recharts | React-friendly chart components |
| Backend | Node.js + Express + TypeScript | Small, familiar API server |
| Validation | Zod | Runtime validation with TypeScript inference |
| Database | SQLite | Easy local setup; still a relational database |
| SQLite driver | `better-sqlite3` or another maintained SQLite driver | Simple local database access |
| Tests | Vitest + Supertest | TypeScript-friendly unit/API tests |
| Icons | Lucide React (optional) | Consistent interface icons |

Use the package manager and Node version available in the assessment environment. Keep the setup minimal.

## 3. High-level architecture

```text
React + TypeScript UI
        |
        | POST /api/chat { question }
        v
Node.js + Express + TypeScript API
        |
        v
Input validation (Zod)
        |
        v
Question interpreter / mocked AI
        |
        v
Allowlisted intent-to-query registry
        |
        v
Parameterised query execution
        |
        v
Relational database (SQLite recommended)
        |
        v
Result formatter (answer + table + KPI + chart data)
        |
        v
Structured JSON response
        |
        v
React renders the answer and copy controls
```

## 4. Suggested repository structure

```text
conversational-data-analyst/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   ├── QuestionInput.tsx
│   │   │   ├── ResultTable.tsx
│   │   │   ├── KpiCards.tsx
│   │   │   ├── ResultChart.tsx
│   │   │   └── CopyActions.tsx
│   │   ├── types/
│   │   │   └── api.ts
│   │   ├── services/
│   │   │   └── chatApi.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── db/
│   │   │   ├── schema.sql
│   │   │   └── seed.ts
│   │   ├── modules/
│   │   │   └── analytics/
│   │   │       ├── analytics.routes.ts
│   │   │       ├── analytics.controller.ts
│   │   │       ├── analytics.service.ts
│   │   │       ├── questionInterpreter.ts
│   │   │       ├── queryRegistry.ts
│   │   │       └── resultFormatter.ts
│   │   ├── middleware/
│   │   │   └── errorHandler.ts
│   │   ├── app.ts
│   │   └── index.ts
│   └── package.json
├── tests/ (or tests inside server)
├── .env.example
├── .gitignore
├── package.json (optional workspace root)
└── README.md
```

The exact structure may be simplified if time is short. Keep the frontend and backend logically separate even if there is a root workspace.

## 5. Responsibilities by layer

### Frontend

- Collect the question.
- Display conversation history and loading/error states.
- Call the chat API.
- Render the structured result using reusable components.
- Offer copy actions.
- Do not connect directly to the database or construct SQL.

### Backend API

- Validate request shape and question length.
- Interpret the question into a known intent.
- Determine the allowed dataset/tables for that intent.
- Select an approved query implementation.
- Execute the query using bound parameters.
- Format a structured response.
- Map internal errors to safe client-facing messages.

### Database

- Hold synthetic banking data.
- Enforce primary keys, foreign keys and sensible constraints.
- Include enough seed rows to make all analytics examples meaningful.

## 6. AI implementation choice

Recommended for the screening MVP: use a deterministic mocked interpreter that maps known question patterns to typed intents. This is explicitly permitted by the assignment and is easier to test within 60 minutes.

Optional enhancement: integrate an LLM that returns a constrained JSON intent object. The LLM must never be allowed to submit arbitrary executable SQL. The backend must validate the intent against the same allowlist and construct the SQL itself.

## 7. Configuration

Keep runtime configuration in environment variables. At minimum, document the database path and API port if they are configurable. Commit `.env.example` with placeholders only; never commit real secrets or `.env`.
