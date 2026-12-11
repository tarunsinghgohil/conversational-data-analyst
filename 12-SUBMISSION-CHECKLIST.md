# Assessment Submission Checklist

## 1. During the monitored session

- [ ] Create the repository at the beginning of the session.
- [ ] Keep screen sharing enabled throughout the exercise.
- [ ] Use AI engineering tools only transparently; the brief permits tools such as Claude Code, Codex and GitHub Copilot.
- [ ] Review generated code and be able to explain important decisions.
- [ ] Keep a clear, truthful commit history.

## 2. Required repository contents

- [ ] Complete source code for frontend and backend.
- [ ] React frontend.
- [ ] Node.js backend.
- [ ] TypeScript used in both frontend and backend.
- [ ] Relational database implementation.
- [ ] Charting library integrated.
- [ ] LLM provider or clearly described mocked AI implementation.
- [ ] `.env.example` with placeholders only.
- [ ] Database schema and/or reproducible seed script.
- [ ] README with setup instructions.
- [ ] README architecture section.
- [ ] README assumptions section.
- [ ] README completed functionality section.
- [ ] README known limitations section.
- [ ] README productionisation approach.
- [ ] At least one meaningful automated test.

## 3. Functional verification

- [ ] Chat-style interface accepts natural-language questions.
- [ ] Relevant dataset/table is selected for supported questions.
- [ ] Query is constructed/selected and executed against the database.
- [ ] Results are database-derived, not hard-coded in the frontend.
- [ ] Textual answer is shown.
- [ ] Table, KPI, bar chart or line chart is shown where appropriate.
- [ ] User can copy answer.
- [ ] User can copy result data.
- [ ] User can copy chart/visualisation output or a documented fallback.
- [ ] Invalid questions are handled gracefully.
- [ ] Technical errors are handled gracefully.
- [ ] Unrestricted AI-generated SQL cannot execute.

## 4. Final explanation to the assessor

Be ready to explain, in your own words:

1. How the React UI communicates with the Node API.
2. How a question is mapped to a dataset and analytics intent.
3. How the application constructs and executes the database query.
4. What prevents arbitrary SQL from being executed.
5. How query results become KPIs, tables and charts.
6. Which tests you ran and what they cover.
7. What limitations remain and how you would productionise the solution.
8. Which AI tools you used and which design/implementation decisions you personally made.

## 5. Honesty check

- [ ] Do not claim a live LLM if using a deterministic mock interpreter.
- [ ] Do not claim tests passed unless they were run successfully.
- [ ] Do not claim optional features that are not implemented.
- [ ] Disclose the AI tools actually used.
- [ ] Understand the code well enough to explain it and make a small change if asked.
