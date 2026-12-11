export const schemaSql = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS branches (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  region TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  segment TEXT NOT NULL CHECK(segment IN ('RETAIL','SME','CORPORATE')),
  branch_id INTEGER NOT NULL REFERENCES branches(id),
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS onboarding_applications (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  application_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('APPROVED','REJECTED','PENDING')),
  product_type TEXT NOT NULL,
  rejection_reason TEXT
);
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  transaction_date TEXT NOT NULL,
  amount NUMERIC NOT NULL CHECK(amount >= 0),
  transaction_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('SUCCESS','FAILED'))
);
CREATE INDEX IF NOT EXISTS idx_customers_branch ON customers(branch_id);
CREATE INDEX IF NOT EXISTS idx_customers_segment ON customers(segment);
CREATE INDEX IF NOT EXISTS idx_applications_customer ON onboarding_applications(customer_id);
CREATE INDEX IF NOT EXISTS idx_applications_date ON onboarding_applications(application_date);
CREATE INDEX IF NOT EXISTS idx_applications_status ON onboarding_applications(status);
CREATE INDEX IF NOT EXISTS idx_transactions_customer ON transactions(customer_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
`;
