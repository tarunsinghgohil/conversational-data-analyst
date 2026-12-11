# Natural-Language Question and Query Engine

## 1. Goal

Convert a user's natural-language banking question into a known analytics intent, select the correct dataset/tables, execute the corresponding safe query and format the result.

## 2. Recommended approach for the 60-minute MVP

Use a deterministic mocked AI interpreter. The assessment permits mocked AI, so a small, transparent intent classifier is acceptable and easier to verify than integrating an external LLM under time pressure.

Do **not** pretend this rule-based implementation is a live LLM. Describe it accurately in the README and AI disclosure.

## 3. Supported intent registry

| Intent | Example phrases | Dataset/tables | Output |
|---|---|---|---|
| `MONTHLY_ONBOARDING_BY_SEGMENT` | monthly onboarding by segment; applications per month by customer segment | `onboarding_applications`, `customers` | Line/bar chart + table + total KPI |
| `BRANCH_REJECTION_RATE` | highest rejection rate by branch; branches with most rejected applications | `onboarding_applications`, `customers`, `branches` | Ranked bar chart + table + KPI |
| `RETAIL_VS_SME_VOLUME` | compare retail and SME onboarding; retail versus SME applications | `onboarding_applications`, `customers` | Bar chart + comparison KPIs + table |
| `TOP_CUSTOMERS_BY_TRANSACTION_VALUE` | top five customers by transaction value; customers with highest transaction total | `transactions`, `customers` | Ranked bar chart + table |

Keep matching simple and explicit. Normalise question text (lowercase, trim whitespace, collapse repeated spaces) before matching.

## 4. Interpreter contract

The interpreter should return a typed object, for example:

```ts
export type Interpretation =
  | { supported: true; intent: AnalyticsIntent }
  | { supported: false; reason: 'NO_MATCH' };
```

The interpreter must not return executable SQL.

## 5. Query registry

Use an allowlisted mapping:

```ts
type QueryHandler = (db: Database) => AnalyticsRows;

const queryRegistry: Record<AnalyticsIntent, QueryHandler> = {
  MONTHLY_ONBOARDING_BY_SEGMENT: getMonthlyOnboardingBySegment,
  BRANCH_REJECTION_RATE: getBranchRejectionRates,
  RETAIL_VS_SME_VOLUME: getRetailVsSmeVolume,
  TOP_CUSTOMERS_BY_TRANSACTION_VALUE: getTopCustomersByTransactionValue
};
```

Adapt the database types and method signatures to the selected driver. The key principle is that only application-authored query handlers are executable.

## 6. Query intent logic

### A. Monthly onboarding by segment

- Join `onboarding_applications` to `customers`.
- Group by year-month and customer segment.
- Pivot or format the grouped result into one row per month with a numeric column per segment (at minimum Retail and SME; include Corporate if convenient).
- Sort ascending by month.

### B. Branch rejection rate

- Join applications → customers → branches.
- Count all applications per branch.
- Count rejected applications per branch.
- Compute percentage safely; denominator must be greater than zero.
- Sort descending by rejection rate.

### C. Retail vs SME onboarding volumes

- Join applications to customers.
- Filter segments to `RETAIL` and `SME`.
- Count applications per segment, not unique customers.
- Return both segments even if one has zero applications, if practical.

### D. Top five customers by transaction value

- Join transactions to customers.
- Include successful transactions only.
- Sum amount per customer.
- Sort descending and limit to five.

## 7. Optional LLM integration

Only implement an LLM if there is time and a working provider/API key is available. If integrated:

1. Send the user question and a short description of supported analytics domains.
2. Ask the model for a constrained JSON intent, not SQL.
3. Parse the response with a runtime schema (for example Zod).
4. Reject any intent not in the allowlist.
5. Use the server-side query registry to construct the SQL.
6. Execute only the approved query function.

Example permitted model output:

```json
{
  "intent": "BRANCH_REJECTION_RATE"
}
```

Do not accept or execute a model-supplied SQL string. Do not let model output select arbitrary tables, columns, joins, functions or statements.

## 8. No-data and unsupported handling

- Unsupported intent: explain which banking analytics question families are supported and show examples.
- Supported intent with no matching rows: return `NO_DATA` and a friendly message; do not fabricate sample results.
- Query failure: log details on the server; return a generic client-safe error.

## 9. Extensibility

To add a new supported analytics question:

1. Define a new literal intent type.
2. Add interpreter matching or LLM schema support.
3. Add one query handler in the registry.
4. Add result formatting and visualization metadata.
5. Add at least one test.

Avoid a large generic natural-language-to-SQL engine for this screening task. A small, safe and working set of query handlers is better.
