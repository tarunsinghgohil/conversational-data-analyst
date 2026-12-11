# UI/UX Specification

## 1. Design direction

Create a clean, professional analytics workspace for banking users. The interface should feel like a focused business tool rather than a generic chatbot clone.

Recommended visual direction:

- Light neutral application background.
- White or softly tinted chat and result surfaces.
- Dark, high-contrast primary text.
- One restrained accent colour for primary actions and chart highlights.
- Clear spacing, subtle borders and modest corner radii.
- Responsive layout that remains usable on a smaller laptop/tablet viewport.

Visual polish is secondary to correct data flow and a reliable application.

## 2. Main page layout

Suggested layout:

```text
┌────────────────────────────────────────────────────────────┐
│ Brand / Conversational Data Analyst        API status       │
├──────────────────────┬─────────────────────────────────────┤
│ Suggested questions  │ Conversation                         │
│                      │                                      │
│ • Monthly onboarding │ User question                        │
│ • Branch rejection   │ Assistant text answer                 │
│ • Retail vs SME       │ KPI cards                            │
│ • Top customers       │ Chart                                │
│                      │ Result table                         │
│                      │ Copy actions                         │
├──────────────────────┴─────────────────────────────────────┤
│ Ask a question...                              [Send]       │
└────────────────────────────────────────────────────────────┘
```

The sidebar is optional. If time is short, use suggestion chips above the chat input instead.

## 3. Required components

### Chat window

- Scrollable conversation history.
- User and assistant message styling.
- Loading indicator while the request is pending.
- Error message treatment that does not destroy previous results.

### Suggested question chips

Include the four assignment examples. Clicking a chip should populate or submit that question.

### Question input

- Placeholder: `Ask a question about onboarding, branches or transactions...`
- Send button.
- Enter submits; Shift+Enter inserts a new line if using a textarea.
- Disable submit while the request is empty or in progress.
- Preserve focus and allow another query after completion.

### Assistant result

Render any available response sections:

- Text answer.
- KPI cards.
- Chart.
- Table.
- Copy controls.

Do not show empty chart/table containers when a response does not include that section.

### Table

- Show readable column labels.
- Align numeric values consistently.
- Handle long names and small screens gracefully.
- Display a no-results state when rows are empty.

### Chart

Use Recharts or another selected charting library.

- Bar chart for ranked/comparison data.
- Line chart for monthly time-series data.
- Include title, axis labels or clear tick labels, tooltip and legend where useful.
- Use the chart metadata returned by the backend rather than hard-coding dataset values in the UI.
- Provide an accessible text/table equivalent for the values.

### Copy actions

Offer:

- Copy answer.
- Copy table data (CSV or JSON).
- Copy chart/visualisation (SVG if supported; otherwise chart title + underlying data).

Show feedback such as `Copied` or `Could not copy — use the table copy option`.

## 4. UI states

| State | Expected UI |
|---|---|
| Initial | Brief product explanation and example questions |
| Typing | Input remains responsive |
| Loading | Spinner or subtle progress text; prevent duplicate submit |
| Success | Assistant answer and available result views |
| Unsupported | Friendly explanation and supported question examples |
| No data | Clear message; do not fabricate results |
| API error | Retry-friendly message; preserve prior messages |
| Copy success | Small non-blocking confirmation |

## 5. Accessibility and usability

- Use semantic buttons, labels and headings.
- Ensure visible keyboard focus.
- Do not rely on colour alone to convey status or chart categories.
- Give icon-only buttons accessible labels.
- Use sufficient text contrast.
- Keep keyboard submission behaviour predictable.

## 6. Suggested empty-state copy

**Ask your banking data a question**

Explore onboarding performance, branch rejection rates and customer transaction value using natural language.

Example prompts:

- Show monthly onboarding applications by customer segment
- Which branches have the highest rejection rate?
- Compare retail and SME onboarding volumes
- Show the top five customers by transaction value
