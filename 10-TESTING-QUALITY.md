# Testing and Quality Plan

## 1. Minimum required automated test

The assignment requires at least one meaningful automated test. Prefer a backend integration test that exercises the real analytics path against a temporary/test database.

Recommended test:

**Given** a known seeded test database with onboarding applications for multiple months and customer segments, **when** the API receives `Show monthly onboarding applications by customer segment`, **then** it returns the `MONTHLY_ONBOARDING_BY_SEGMENT` intent and the expected grouped values.

This verifies more than a trivial function or static page render.

## 2. Additional recommended tests

### Interpreter tests

- Monthly onboarding phrasing maps to `MONTHLY_ONBOARDING_BY_SEGMENT`.
- Branch rejection phrasing maps to `BRANCH_REJECTION_RATE`.
- Retail vs SME phrasing maps to `RETAIL_VS_SME_VOLUME`.
- Top customers/transaction value phrasing maps to `TOP_CUSTOMERS_BY_TRANSACTION_VALUE`.
- Unrelated wording maps to unsupported.

### Query tests

- Branch rejection rate uses rejected count / total applications.
- Retail/SME result counts applications, not unique customers.
- Top five customers includes successful transactions only and returns no more than five rows.
- Monthly series is sorted chronologically.

### API validation tests

- Missing question returns a validation response.
- Empty question returns a validation response.
- Unsupported question returns a friendly structured response.
- Internal exception returns a generic error without a stack trace.

### Security tests

- Invalid intent is rejected by the registry.
- SQL-like input cannot execute arbitrary SQL.
- The backend does not pass user-provided SQL to the database driver.

## 3. Manual acceptance checklist

- [ ] Frontend starts successfully.
- [ ] Backend starts successfully.
- [ ] Database can be created/seeded from documented commands.
- [ ] Monthly onboarding question produces a time-series result.
- [ ] Branch rejection question produces a correctly ranked result.
- [ ] Retail vs SME question compares application counts.
- [ ] Top five transaction question ranks customers by successful transaction amount.
- [ ] Table values match the chart values.
- [ ] Copy answer works.
- [ ] Copy table data works.
- [ ] Copy visualisation or chart data fallback works.
- [ ] Unsupported questions do not crash the app.
- [ ] Empty input is handled.
- [ ] API/database error is displayed gracefully.
- [ ] At least one automated test passes.

## 4. TypeScript quality

- Prefer explicit types for API request/response, intents, table rows, chart configuration and query results.
- Avoid `any`; if unavoidable, isolate it and explain why.
- Parse external or untrusted values at runtime.
- Keep shared response shapes in a clear types module or maintain matching well-defined types across client/server.

## 5. Performance and reliability basics

- Keep seeded data modest.
- Limit ranking/detail query results.
- Avoid repeated database calls for the same response.
- Keep error handling centralised.
- Ensure the UI cannot submit repeated duplicate requests while one is pending.
- Do not let a failed request erase previous conversation results.

## 6. Test reporting

Document the exact test command and actual result in the README. Never claim tests passed unless they were run successfully.
