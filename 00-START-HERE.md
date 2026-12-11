# Conversational Data Analyst — Markdown Task Pack

This folder contains the implementation brief and working instructions for the **Conversational Data Analyst** technical screening assignment.

## How to use this pack

1. Open the project folder in Cursor, Claude Code, Codex, GitHub Copilot Chat, or another AI coding assistant.
2. Read this file first, then provide `13-AI-AGENT-MASTER-PROMPT.md` to the coding assistant.
3. Ask the assistant to read the other Markdown files before changing code.
4. Create the Git repository at the beginning of the monitored assessment and keep screen sharing enabled throughout, as the assessment brief requires.
5. Build and verify a small, working end-to-end product before adding optional polish.
6. Review and understand the code. Be ready to explain the architecture, query-safety controls, and decisions you made. Disclose the AI tools you used honestly.

## Files in this pack

| File | Purpose |
|---|---|
| `01-PROJECT-BRIEF.md` | Original assignment translated into a clear product goal and scope |
| `02-PRD-REQUIREMENTS.md` | Functional requirements and acceptance criteria |
| `03-TECH-STACK-ARCHITECTURE.md` | Required stack, recommended stack, architecture and folder structure |
| `04-DATABASE-SCHEMA-SEED.md` | Banking sample schema, relationships, seed data and business definitions |
| `05-API-CONTRACT.md` | Backend endpoints, request/response shapes and TypeScript contracts |
| `06-NLQ-QUERY-ENGINE.md` | Natural-language interpretation, intent mapping and query execution flow |
| `07-SECURITY-GUARDRAILS.md` | SQL safety, validation, limits, errors and basic security controls |
| `08-UI-UX-SPEC.md` | Chat interface, result components, states and visual behaviour |
| `09-IMPLEMENTATION-PLAN.md` | Prioritised implementation plan for a 60-minute session |
| `10-TESTING-QUALITY.md` | Required automated test, manual checks and quality gates |
| `11-README-TEMPLATE.md` | README content the application repository should contain |
| `12-SUBMISSION-CHECKLIST.md` | Final repository and assessment checklist |
| `13-AI-AGENT-MASTER-PROMPT.md` | Main copy-paste prompt for the coding assistant |

## Source alignment and assumptions

The mandatory requirements in this pack come from the supplied assessment brief: React; Node.js; TypeScript on both frontend and backend; a relational database; a charting library; an LLM provider or mocked AI; a chat-style natural-language interface; relevant dataset/table selection; query construction and database execution; result presentation; copy functionality; graceful invalid-question/error handling; at least two logically distinct banking datasets; safe database access; and the specified repository deliverables.

The detailed stack choices, sample schema, endpoint names, design suggestions and implementation sequence are **recommended implementation decisions**, not additional instructions issued by the employer. They can be adjusted if needed, but do not remove any mandatory assessment requirement.

## Important scope rule

Prioritise a reliable vertical slice:

**Ask a supported question → interpret it → select an approved query → execute it safely → render the actual database result → copy the result.**

A deterministic/mock AI implementation is acceptable. Do not spend the session building a complex AI integration at the expense of a working application.
