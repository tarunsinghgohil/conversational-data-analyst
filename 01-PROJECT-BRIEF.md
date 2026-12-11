# Project Brief — Conversational Data Analyst

## 1. Product goal

Build a full-stack web application that lets a user ask business questions in natural language and receive answers calculated from structured banking data.

The experience should feel like a lightweight analyst chat: the user asks a question; the system identifies the relevant data; the backend builds a safe database query; the query is executed; and the answer is presented in a useful format.

## 2. Example questions from the assignment

The application should be able to answer questions in the spirit of these examples:

- Show monthly onboarding applications by customer segment.
- Which branches have the highest rejection rate?
- Compare retail and SME onboarding volumes.
- Show the top five customers by transaction value.

The implementation should support at least these four example question families.

## 3. Mandatory technology

- React for the frontend.
- Node.js for the backend.
- TypeScript for both frontend and backend.
- A relational database, such as PostgreSQL, MySQL, SQLite or Microsoft SQL Server.
- Any charting library.
- Any LLM provider or a mocked AI implementation.

## 4. Required user journey

1. The user opens the application and sees a chat-style interface.
2. The user types a natural-language business question.
3. The frontend validates the basic input and sends it to the backend.
4. The backend interprets the question and identifies the relevant dataset/table(s).
5. The backend constructs or selects an appropriate query.
6. The backend validates the query path and executes it against the relational database.
7. The backend returns a structured response.
8. The frontend displays a textual answer and, where appropriate, a table, KPI card, bar chart or line chart.
9. The user can copy the answer, data or visualisation output.
10. Unsupported questions and technical failures produce helpful error messages rather than crashing the application.

## 5. Sample data requirement

Create original sample banking data. Include at least two logically distinct datasets. Recommended domains:

- Customer and branch information.
- Onboarding applications.
- Transactions.

For a useful demo, implement all three domains with related relational tables. Use synthetic data only; do not use real customer information.

## 6. Engineering expectations

Demonstrate:

- Strong TypeScript usage.
- Clear frontend/backend separation.
- Modular, maintainable code.
- Input validation.
- Safe database access.
- Proper error handling.
- Structured API responses.
- Basic security awareness.
- Sensible use of AI-generated code.

Do not allow unrestricted AI-generated SQL to execute without validation or control.

## 7. Submission requirements

At the end of the session, provide access to a repository containing:

- Complete source code.
- Setup instructions.
- `.env.example`.
- Database schema or seed script.
- A brief README covering architecture, assumptions, completed functionality, known limitations and productionisation approach.
- At least one meaningful automated test.
- Clear commit history.

Also disclose which AI development tools were used and briefly explain which architectural and implementation decisions were made personally.

The assessment brief also requires the candidate to share their screen throughout the exercise and create the repository at the beginning.
