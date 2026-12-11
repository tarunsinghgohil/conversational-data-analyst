import { Database } from 'sql.js';
import { AnalyticsIntent, TableRow } from '../../types.js';

function rows(db: Database, sql: string, params: Array<string | number | null> = []): TableRow[] {
  const statement = db.prepare(sql);
  if (params.length) statement.bind(params);
  const result: TableRow[] = [];
  while (statement.step()) result.push(statement.getAsObject() as TableRow);
  statement.free();
  return result;
}

export function getMonthlyOnboarding(db: Database): TableRow[] {
  return rows(db, `
    SELECT substr(a.application_date,1,7) AS month,
      SUM(CASE WHEN c.segment='RETAIL' THEN 1 ELSE 0 END) AS retail,
      SUM(CASE WHEN c.segment='SME' THEN 1 ELSE 0 END) AS sme,
      SUM(CASE WHEN c.segment='CORPORATE' THEN 1 ELSE 0 END) AS corporate
    FROM onboarding_applications a JOIN customers c ON c.id=a.customer_id
    GROUP BY substr(a.application_date,1,7)
    ORDER BY month ASC
    LIMIT 12`);
}

export function getBranchRejectionRates(db: Database): TableRow[] {
  return rows(db, `
    SELECT b.name AS branch,
      COUNT(a.id) AS totalApplications,
      SUM(CASE WHEN a.status='REJECTED' THEN 1 ELSE 0 END) AS rejectedApplications,
      ROUND(100.0 * SUM(CASE WHEN a.status='REJECTED' THEN 1 ELSE 0 END) / COUNT(a.id), 2) AS rejectionRate
    FROM branches b
    JOIN customers c ON c.branch_id=b.id
    JOIN onboarding_applications a ON a.customer_id=c.id
    GROUP BY b.id,b.name
    HAVING COUNT(a.id)>0
    ORDER BY rejectionRate DESC,b.name ASC
    LIMIT 5`);
}

export function getRetailVsSme(db: Database): TableRow[] {
  return rows(db, `
    SELECT c.segment AS segment, COUNT(a.id) AS applications
    FROM customers c JOIN onboarding_applications a ON a.customer_id=c.id
    WHERE c.segment IN ('RETAIL','SME')
    GROUP BY c.segment
    ORDER BY c.segment`);
}

export function getTopCustomers(db: Database): TableRow[] {
  return rows(db, `
    SELECT c.full_name AS customer,
      ROUND(SUM(t.amount),2) AS transactionValue
    FROM transactions t JOIN customers c ON c.id=t.customer_id
    WHERE t.status='SUCCESS'
    GROUP BY c.id,c.full_name
    ORDER BY transactionValue DESC,c.full_name ASC
    LIMIT 5`);
}

export type QueryHandler = (db: Database) => TableRow[];
export const queryRegistry: Record<AnalyticsIntent, QueryHandler> = {
  MONTHLY_ONBOARDING_BY_SEGMENT: getMonthlyOnboarding,
  BRANCH_REJECTION_RATE: getBranchRejectionRates,
  RETAIL_VS_SME_VOLUME: getRetailVsSme,
  TOP_CUSTOMERS_BY_TRANSACTION_VALUE: getTopCustomers
};
