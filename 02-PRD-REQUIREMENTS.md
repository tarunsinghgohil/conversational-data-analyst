# Product Requirements and Acceptance Criteria

## 1. Users and primary use case

**Primary user:** a business analyst, operations manager or banking stakeholder who wants a quick answer from banking datasets without writing SQL.

**Primary use case:** ask a question in plain English and receive an answer based on real rows in the application's database.

## 2. Functional requirements

### FR-01 — Chat-style interface

- Show a clear product title and a chat conversation area.
- Provide a multiline or single-line question input and a Send action.
- Show user and assistant messages as distinct message types.
- Show a loading/thinking state while a question is processed.
- Allow the user to submit another question after a response.

**Acceptance:** a user can submit a question and see it in the conversation, followed by an assistant response.

### FR-02 — Natural-language question handling

- Accept a natural-language question as text.
- Trim whitespace and reject an empty question.
- Interpret the question into a supported analytical intent.
- Identify the relevant domain/tables for the intent.
- Support, at minimum, the four question families listed in `01-PROJECT-BRIEF.md`.

**Acceptance:** all four sample question families return the correct result from the seeded database.

### FR-03 — Query construction and execution

- Construct or select an appropriate database query for the identified intent.
- Execute the query using the relational database.
- Use parameterised values and pre-approved query templates/builders.
- Return only the columns and records required for the answer.

**Acceptance:** changing the seeded database changes the displayed results; the frontend does not use hard-coded demo figures as the answer.

### FR-04 — Result presentation

The assistant response may contain one or more of:

- A concise textual answer.
- A data table.
- One or more KPI cards.
- A bar chart.
- A line chart.

Choose a visual based on the question. Examples:

| Question family | Recommended output |
|---|---|
| Monthly onboarding by segment | Line or grouped bar chart + table |
| Highest branch rejection rate | Ranked table + bar chart + KPI |
| Retail vs SME volume | KPI cards + bar chart |
| Top five customers by transaction value | Ranked table + bar chart |

**Acceptance:** results are rendered from the backend response, with readable labels and values.

### FR-05 — Copy capability

Provide controls to copy:

- The textual answer.
- Table data in a useful text format such as CSV or JSON.
- Visualisation output. Preferred implementation: copy the chart SVG or chart summary/data; provide a fallback to copy the chart's underlying data if image/SVG clipboard writing is unsupported.

**Acceptance:** each copy control gives user feedback on success/failure. Clipboard actions happen only after a user action.

### FR-06 — Invalid questions and errors

Handle:

- Empty questions.
- Unsupported or ambiguous questions.
- No matching records.
- Backend/network failures.
- Database/query failures.

**Acceptance:** show a helpful, non-technical message and keep the chat usable. Do not expose stack traces, database credentials or raw internal errors to the client.

### FR-07 — Banking sample datasets

Create at least two logically distinct datasets. Recommended tables:

- `branches` and `customers` for customer/branch information.
- `onboarding_applications` for onboarding outcomes.
- `transactions` for transaction values.

**Acceptance:** schema and seed scripts are committed; relationships and constraints are clear; records are synthetic.

## 3. Non-functional requirements

- TypeScript in both application tiers.
- Strict or reasonably strict TypeScript configuration.
- Clear frontend/backend separation.
- Modular files and understandable naming.
- Server-side input validation.
- Safe, restricted query execution.
- Structured success and error API responses.
- One meaningful automated test minimum.
- Setup can be completed from the README.

## 4. Definition of done

The MVP is complete when:

1. Frontend and backend start using documented commands.
2. Database schema and seed data can be created from documented commands.
3. All four required example questions return correct database-derived results.
4. At least one chart and one table are rendered from API data.
5. Copy actions work or fall back gracefully.
6. Invalid questions and API/database failures are handled gracefully.
7. At least one meaningful automated test passes.
8. `.env.example`, schema/seed files and README are included.
9. AI tool usage and personal decisions can be truthfully disclosed.
