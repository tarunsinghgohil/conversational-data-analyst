# Conversational Data Analyst

A full-stack natural-language analytics demo for synthetic banking data. It uses a deterministic intent interpreter and allowlisted, application-authored SQL queries.

## Technology

- React 19 + Vite + TypeScript
- Node.js + Express + TypeScript
- SQLite-compatible in-memory/file database via `sql.js`
- Recharts
- Vitest + Supertest
- AI approach: deterministic mocked intent interpreter

## Setup

```bash
npm.cmd install
npm.cmd run db:setup
npm.cmd run dev
```

Open `http://127.0.0.1:5173`. The API runs on `http://127.0.0.1:3001`.

## Commands

```bash
npm.cmd run db:setup
npm.cmd run dev
npm.cmd run build
npm.cmd test
```

## Supported questions

- Show monthly onboarding applications by customer segment
- Which branches have the highest rejection rate?
- Compare retail and SME onboarding volumes
- Show the top five customers by transaction value

## Test-data fixtures

`npm.cmd run db:setup` recreates the database with deterministic synthetic data,
including labelled fixtures intended for quick manual verification:

- **Summit Test Branch** has 10 applications, including 8 rejected (an 80.00%
  rejection rate), so it should be first in the branch-rejection result.
- **Test Retail Peak** has successful transaction value of 425,000 and should be
  the top customer.
- **Test SME Peak** has successful transaction value of 330,000; **Test
  Corporate Control** has 250,000.
- **Test Failed Only** has 1,499,999 of failed transactions and must not appear
  in the top-customer result.
- **Test No Applications** and **Test Zero Value** cover customers without
  application records and a valid zero-value successful transaction.

Use the four suggested questions in the UI to exercise every supported result
type (line chart, bar charts, KPI cards, tables, and copy actions). Also try an
empty question and an unrelated question such as `What is the weather tomorrow?`
to verify validation and the unsupported-question state.

## Data model

The synthetic database contains `branches`, `customers`, `onboarding_applications`, and `transactions`. Customers belong to branches; applications and transactions belong to customers.

## Business assumptions

- Branch rejection rate is rejected applications divided by all applications for the branch, multiplied by 100.
- Branch rankings return at most five branches.
- Retail and SME volume counts onboarding applications, not unique customers.
- Top customer value sums successful transactions only.
- Monthly results include approved, rejected and pending applications.
- Monthly results return at most 12 months, ordered oldest to newest.

## Architecture and safety

The React UI calls `POST /api/chat`. The backend validates input, maps the text to a typed intent, chooses a fixed query handler from an allowlist, executes that handler, and formats database rows for the UI. User text is never inserted into SQL and the application does not accept SQL strings or arbitrary intent values.

## Completed functionality

- Chat-style interface with suggested questions
- Four database-backed analytics intents
- Tables, KPI cards, bar charts and line charts
- Copy answer, copy table CSV and copy chart data
- Unsupported, empty-input and API error states
- API health and example endpoints

## Known limitations

- Intent matching is deterministic and limited to the documented question families.
- The demo does not support conversation memory, date ranges or live LLM interpretation.
- `sql.js` is an embedded demo database, not a production database service.

## Automated tests

Run `npm.cmd test`. The integration suite verifies all four database-backed intents, empty/missing/oversized input, unsupported questions and SQL-like input. The current suite contains 9 passing API tests.

## Security and productionisation

Input is validated server-side and analytics SQL is fixed and allowlisted. Productionisation would add least-privilege database credentials, request limits, authentication, auditing, query timeouts, row limits, monitoring and a managed relational database.

## AI development disclosure

- AI tool: GitHub Copilot / Copilot SDK in VS Code
- AI assistance: repository inspection, implementation, tests and documentation
- The candidate should review, test and explain the architecture and any changes made personally before submission.

## Repository

https://github.com/tarunsinghgohil/conversational-data-analyst
