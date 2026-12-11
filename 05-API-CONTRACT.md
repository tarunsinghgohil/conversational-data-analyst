# Backend API Contract

## 1. API conventions

- Base path: `/api`.
- JSON request and response bodies.
- Use TypeScript interfaces/types shared with or mirrored by the frontend.
- Validate all input on the server, even if the frontend also validates it.
- Return consistent success and error structures.

## 2. `GET /api/health`

Purpose: confirm that the API is running and, optionally, that the database can be reached.

Example response:

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "database": "connected"
  }
}
```

Do not expose connection strings or secrets.

## 3. `GET /api/examples`

Purpose: provide suggested example questions for the empty chat state.

Example response:

```json
{
  "success": true,
  "data": [
    "Show monthly onboarding applications by customer segment",
    "Which branches have the highest rejection rate?",
    "Compare retail and SME onboarding volumes",
    "Show the top five customers by transaction value"
  ]
}
```

This endpoint is optional if the examples are kept as frontend constants.

## 4. `POST /api/chat`

Purpose: interpret a natural-language question, choose a controlled analytics query, execute it and return a renderable answer.

### Request

```json
{
  "question": "Show monthly onboarding applications by customer segment"
}
```

Validation:

- `question` must be a string.
- Trim leading/trailing whitespace.
- Reject empty strings.
- Recommended maximum length: 500 characters.
- Reject malformed JSON with a safe `400` response.

### Successful response example — chart and table

```json
{
  "success": true,
  "data": {
    "question": "Show monthly onboarding applications by customer segment",
    "intent": "MONTHLY_ONBOARDING_BY_SEGMENT",
    "dataset": ["onboarding_applications", "customers"],
    "answer": "Onboarding applications are shown by month and customer segment.",
    "visualization": {
      "type": "line",
      "title": "Monthly onboarding applications by segment",
      "xKey": "month",
      "series": [
        { "dataKey": "retail", "label": "Retail" },
        { "dataKey": "sme", "label": "SME" }
      ],
      "data": [
        { "month": "2026-01", "retail": 12, "sme": 5 },
        { "month": "2026-02", "retail": 16, "sme": 8 }
      ]
    },
    "table": {
      "columns": [
        { "key": "month", "label": "Month" },
        { "key": "retail", "label": "Retail" },
        { "key": "sme", "label": "SME" }
      ],
      "rows": [
        { "month": "2026-01", "retail": 12, "sme": 5 },
        { "month": "2026-02", "retail": 16, "sme": 8 }
      ]
    },
    "kpis": [
      { "label": "Total applications", "value": 41, "format": "number" }
    ],
    "copy": {
      "text": "Onboarding applications are shown by month and customer segment."
    }
  }
}
```

The example numbers above are illustrative only. The implementation must return values queried from its own database.

### Unsupported question response

Use HTTP `200` or `422` consistently; recommended: `200` with a structured `UNSUPPORTED_QUESTION` response because the request itself is valid but the analytics intent is not supported.

```json
{
  "success": true,
  "data": {
    "question": "What is the weather tomorrow?",
    "intent": null,
    "answer": "I can't answer that question from the available banking datasets yet. Try one of the suggested banking analytics questions.",
    "visualization": null,
    "table": null,
    "kpis": [],
    "status": "UNSUPPORTED_QUESTION"
  }
}
```

### Error response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please enter a question before sending."
  }
}
```

Do not return SQL text, stack traces, file paths, environment variables or database details to the browser.

## 5. Suggested TypeScript contracts

```ts
export type AnalyticsIntent =
  | 'MONTHLY_ONBOARDING_BY_SEGMENT'
  | 'BRANCH_REJECTION_RATE'
  | 'RETAIL_VS_SME_VOLUME'
  | 'TOP_CUSTOMERS_BY_TRANSACTION_VALUE';

export type VisualizationType = 'bar' | 'line';

export interface ChartSeries {
  dataKey: string;
  label: string;
}

export interface TableColumn {
  key: string;
  label: string;
}

export interface Kpi {
  label: string;
  value: string | number;
  format?: 'number' | 'currency' | 'percentage';
}

export interface ChatAnalyticsData {
  question: string;
  intent: AnalyticsIntent | null;
  dataset: string[];
  answer: string;
  visualization: null | {
    type: VisualizationType;
    title: string;
    xKey: string;
    series: ChartSeries[];
    data: Array<Record<string, string | number>>;
  };
  table: null | {
    columns: TableColumn[];
    rows: Array<Record<string, string | number | null>>;
  };
  kpis: Kpi[];
  status?: 'OK' | 'UNSUPPORTED_QUESTION' | 'NO_DATA';
}
```

The backend and frontend may refine these types, but keep the response predictable and strongly typed.

## 6. HTTP status guidance

- `200`: successfully processed, including a well-formed but unsupported question if using the response shape above.
- `400`: malformed request or missing/invalid question.
- `500`: unexpected internal error; return a generic message only.

## 7. Backend module boundaries

- Route: parse HTTP path and method.
- Controller: extract validated request and call service.
- Service: orchestrate interpretation, query selection, database call and result formatting.
- Interpreter: produce a typed intent or unsupported result.
- Query registry: map each supported intent to a controlled query function.
- Formatter: convert database rows into answer/table/KPI/chart payloads.
- Error middleware: format errors consistently.
