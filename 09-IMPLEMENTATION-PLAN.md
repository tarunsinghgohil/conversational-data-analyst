# Implementation Plan — 60-Minute Assessment

## 1. Priority principle

The assignment must be completed in a monitored 60-minute session. Create the repository at the beginning and keep the screen shared throughout. Use AI tools transparently and review the generated code as you go.

Build the smallest complete end-to-end product first. Avoid spending too long on styling, external LLM setup or optional features.

## 2. Suggested time allocation

| Time | Priority | Expected output |
|---|---|---|
| 0–5 min | P0 | Create repository, initialise project and commit baseline |
| 5–12 min | P0 | React + TypeScript frontend and Node + TypeScript backend start |
| 12–22 min | P0 | Relational schema, deterministic seed data and DB connection |
| 22–32 min | P0 | Intent interpreter and four allowlisted query handlers |
| 32–42 min | P0 | `/api/chat` structured response and graceful error handling |
| 42–50 min | P0 | Chat UI renders answer, table, KPI and chart from API |
| 50–54 min | P1 | Copy answer, copy data/chart output, loading and empty states |
| 54–58 min | P0 | Add/run one meaningful automated test; fix critical issues |
| 58–60 min | P0 | README, `.env.example`, final check and honest AI disclosure |

This is a recommended sequence, not a guarantee. Adapt to the environment and prioritise a working vertical slice.

## 3. P0 — Must complete

- React + TypeScript frontend.
- Node.js + TypeScript backend.
- Relational database and reproducible schema/seed.
- At least two distinct banking datasets.
- Four example question families supported.
- Safe query registry; no unrestricted SQL execution.
- Structured `/api/chat` response.
- Display actual database results in chat UI.
- At least one meaningful automated test.
- README, `.env.example`, schema/seed script.
- Basic error handling.

## 4. P1 — Complete if time permits

- Better empty state and suggested question chips.
- KPI cards plus more than one chart type.
- Copy answer/table/chart data.
- Health endpoint and API status indicator.
- Additional validation/security tests.
- Responsive refinements and accessible labels.

## 5. P2 — Optional only

- External LLM provider integration.
- Date-range filters.
- Conversation persistence.
- User authentication or role management.
- Export to PDF/Excel.
- Complex generic text-to-SQL generation.

Do not pursue P2 work before P0 is complete.

## 6. Suggested real commit sequence

Create commits as actual milestones are completed. Do not fabricate earlier timestamps or claim changes that were not made.

1. `chore: initialise TypeScript full-stack project`
2. `feat: add banking schema and deterministic seed data`
3. `feat: add safe analytics intent and query handlers`
4. `feat: expose structured chat analytics API`
5. `feat: build chat results and chart interface`
6. `test: cover analytics query flow and validation`
7. `docs: add setup and assessment notes`

Combine or rename commits as appropriate. The important point is a clear, truthful history.

## 7. End-of-session smoke test

Run each sample question in the browser and verify:

- A response appears.
- The response is based on database records.
- The correct dataset/intent is selected.
- The table/chart agrees with the data.
- Copy action works or falls back.
- An unrelated question receives a helpful unsupported message.
- Empty input is blocked/rejected.
- The test command passes.
- A fresh setup is documented.
