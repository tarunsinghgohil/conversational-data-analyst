# Database Schema, Sample Data and Business Definitions

## 1. Database choice

Use a relational database. SQLite is recommended for the timed MVP because it has minimal local setup. PostgreSQL, MySQL or another relational database is also acceptable if already available.

## 2. Required logical datasets

The assignment requires at least two logically distinct datasets. The recommended design provides three related banking domains:

1. Customer and branch information.
2. Onboarding applications.
3. Transactions.

All data must be synthetic. Do not use real personal or banking data.

## 3. Recommended schema

### `branches`

| Column | Type | Rules |
|---|---|---|
| `id` | INTEGER | Primary key |
| `name` | TEXT | Not null, unique |
| `city` | TEXT | Not null |
| `region` | TEXT | Not null |

### `customers`

| Column | Type | Rules |
|---|---|---|
| `id` | INTEGER | Primary key |
| `full_name` | TEXT | Not null; synthetic name |
| `segment` | TEXT | `RETAIL`, `SME` or `CORPORATE` |
| `branch_id` | INTEGER | Foreign key to `branches.id` |
| `created_at` | TEXT/DATE | ISO date/time |

### `onboarding_applications`

| Column | Type | Rules |
|---|---|---|
| `id` | INTEGER | Primary key |
| `customer_id` | INTEGER | Foreign key to `customers.id` |
| `application_date` | TEXT/DATE | Not null, ISO date |
| `status` | TEXT | `APPROVED`, `REJECTED` or `PENDING` |
| `product_type` | TEXT | Example: `SAVINGS`, `CURRENT`, `BUSINESS` |
| `rejection_reason` | TEXT | Nullable; populated for rejected records where appropriate |

### `transactions`

| Column | Type | Rules |
|---|---|---|
| `id` | INTEGER | Primary key |
| `customer_id` | INTEGER | Foreign key to `customers.id` |
| `transaction_date` | TEXT/DATE | Not null, ISO date |
| `amount` | NUMERIC/DECIMAL | Not null, non-negative |
| `transaction_type` | TEXT | Example: `CREDIT`, `DEBIT` |
| `status` | TEXT | Example: `SUCCESS`, `FAILED` |

## 4. Relationships

```text
branches 1 ---- many customers
customers 1 ---- many onboarding_applications
customers 1 ---- many transactions
```

Use foreign-key constraints and enable foreign-key enforcement in SQLite.

## 5. Seed data expectations

Create a deterministic seed script with enough variation to make charts and rankings meaningful. A practical target is:

- 4–6 branches across multiple cities/regions.
- 25–40 customers across Retail, SME and Corporate segments.
- 60–100 onboarding applications across multiple months and all three statuses.
- 80–150 transactions across multiple customers and dates.

These row counts are recommendations, not employer-specified minimums. A smaller dataset is acceptable if every supported query returns meaningful results.

Make sure the seeded data includes:

- More than one month of applications.
- Both Retail and SME customers.
- At least one branch with a different rejection rate from another branch.
- Customers with different transaction totals so a top-five ranking is meaningful.
- Some pending and rejected applications.

Use a fixed seed (or explicit insert statements) so automated tests are repeatable.

## 6. Business definitions

Use these definitions consistently and state them in the README.

### Monthly onboarding applications by customer segment

- Count applications grouped by calendar month of `application_date` and customer `segment`.
- Join applications to customers by `customer_id`.
- Include all application statuses unless the question specifically asks for a status filter.
- Sort months ascending.

### Branch rejection rate

- Numerator: number of `REJECTED` onboarding applications associated with customers assigned to the branch.
- Denominator: all onboarding applications associated with customers assigned to the branch.
- Rejection rate = rejected count / total application count × 100.
- Exclude branches with zero applications from the ranking.
- Sort by rejection rate descending; use rejected count or branch name as a stable tie-breaker.

### Retail vs SME onboarding volumes

- Count onboarding applications for customers whose segment is `RETAIL` or `SME`.
- Return separate counts for both segments.
- Do not count customers; count applications.

### Top five customers by transaction value

- Sum successful transaction amounts by customer.
- Sort the total descending.
- Return at most five customers.
- Exclude failed transactions. State this assumption in the response or README.

## 7. Suggested indexes

Add indexes where useful:

- `customers(branch_id)`
- `customers(segment)`
- `onboarding_applications(customer_id)`
- `onboarding_applications(application_date)`
- `onboarding_applications(status)`
- `transactions(customer_id)`
- `transactions(transaction_date)`
- `transactions(status)`

Do not spend excessive time tuning a small demo database.

## 8. Deliverables

Commit the SQL schema and seed script. The exact filenames can follow the architecture document. Ensure a new developer can recreate the database using documented commands.
