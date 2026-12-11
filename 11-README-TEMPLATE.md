# Conversational Data Analyst

A full-stack natural-language analytics demo for synthetic banking data. Users can ask supported business questions and receive database-derived answers with tables, KPI cards and charts.

## Features

- Chat-style natural-language question interface.
- Supported banking analytics: monthly onboarding by segment, branch rejection rate, Retail vs SME onboarding volume, and top customers by transaction value.
- Relational database with synthetic sample data.
- Controlled intent-to-query registry; no unrestricted AI-generated SQL execution.
- Text answers, tables, KPI cards and charts.
- Copy actions for answers and result data.
- Graceful handling of unsupported questions and errors.

Update this list to reflect only features actually completed.

## Technology

- Frontend: React + TypeScript + [Vite/version]
- Backend: Node.js + [Express/other] + TypeScript
- Database: [SQLite/PostgreSQL/MySQL/etc.]
- Charting: [Recharts/other]
- AI approach: [deterministic mocked intent interpreter / provider name and constrained JSON output]
- Tests: [Vitest/Jest/etc.]

## Architecture

Describe the actual request flow:

`React UI → Node API → input validation → question interpreter → allowlisted query handler → relational database → response formatter → UI result components`.

Explain how frontend/backend separation and query safety are implemented.

## Prerequisites

- Node.js: [version]
- npm/pnpm/yarn: [version if relevant]
- [Database requirement, if any]

## Setup

Provide the actual commands to install dependencies, configure environment variables, create the database, seed data, run the frontend/backend and run tests.

Example structure (replace placeholders with commands that really work):

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Create/seed database
npm run db:setup

# Start development servers
npm run dev

# Run automated tests
npm test
```

If the project uses separate `client` and `server` folders, document the commands for each.

## Environment variables

List every required variable and a safe example value. Refer to `.env.example`. Do not include real secrets.

## Supported questions

1. Show monthly onboarding applications by customer segment.
2. Which branches have the highest rejection rate?
3. Compare retail and SME onboarding volumes.
4. Show the top five customers by transaction value.

Add any other supported questions that are genuinely implemented.

## Data model

Describe the actual tables, relationships and seed data. Confirm that all records are synthetic.

## Assumptions

Document business assumptions, including:

- Branch rejection rate = rejected onboarding applications / all onboarding applications × 100.
- Retail/SME onboarding volume counts applications, not unique customers.
- Top customer transaction value sums successful transactions only.
- Any date range or status assumptions actually used.

Change these if the implementation uses different definitions.

## Completed functionality

List what works and how it was verified.

## Known limitations

List unsupported question types, limits of the mocked interpreter, missing filters, visual/copy limitations and other known gaps. Be honest.

## Security considerations

Explain input validation, allowlisted intents/query handlers, parameterised values, result limits and safe error responses. State any limitations of the demo database setup.

## Automated tests

Document the test framework, what the meaningful test covers, and the exact command/result. Only report a passing result if it was actually run.

## Productionisation approach

Briefly describe the next steps for a production system, such as:

- Authentication and role-based access control.
- Least-privilege/read-only analytics database credentials.
- Auditing and monitoring.
- Governed semantic layer and reviewed metrics.
- Query timeouts, row limits and rate limits.
- Stronger dataset-level access controls and data masking.
- LLM provider secret management and constrained structured output if an LLM is introduced.
- Observability, deployment pipeline, backups and operational controls.

## AI development disclosure

- AI tools used: [list actual tools]
- What AI tools helped with: [truthful description]
- Architectural/implementation decisions made personally: [explain your own decisions]
- What you reviewed, tested and changed: [truthful description]

## Repository

[Add repository URL if required by the assessment submission process.]
