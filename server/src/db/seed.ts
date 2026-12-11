import { Database } from 'sql.js';
import { schemaSql } from './schema.js';

export function seedDatabase(db: Database): void {
  db.exec('DROP TABLE IF EXISTS transactions; DROP TABLE IF EXISTS onboarding_applications; DROP TABLE IF EXISTS customers; DROP TABLE IF EXISTS branches;');
  db.exec(schemaSql);
  const branches = [
    [1,'Central Banking','Mumbai','West'], [2,'North Avenue','Delhi','North'],
    [3,'Harbour Branch','Chennai','South'], [4,'Garden City','Bengaluru','South'],
    [5,'River Gate','Kolkata','East'],
    // This branch and its customers are intentionally named fixtures. They make
    // the analytics results easy to verify manually in the demo UI.
    [6,'Summit Test Branch','Pune','West']
  ];
  for (const b of branches) db.run('INSERT INTO branches (id,name,city,region) VALUES (?,?,?,?)', b);
  const segments = ['RETAIL','RETAIL','RETAIL','SME','SME','CORPORATE'];
  for (let i = 1; i <= 36; i++) {
    const segment = segments[(i - 1) % segments.length];
    db.run('INSERT INTO customers (id,full_name,segment,branch_id,created_at) VALUES (?,?,?,?,?)',
      [i, `Synthetic Customer ${i}`, segment, ((i - 1) % 5) + 1, `2025-${String(1 + ((i - 1) % 12)).padStart(2,'0')}-10`]);
  }

  const testCustomers = [
    [37, 'Test Retail Peak', 'RETAIL', 6, '2026-01-05'],
    [38, 'Test SME Peak', 'SME', 6, '2026-01-06'],
    [39, 'Test Corporate Control', 'CORPORATE', 6, '2026-01-07'],
    [40, 'Test Failed Only', 'RETAIL', 6, '2026-01-08'],
    [41, 'Test No Applications', 'SME', 6, '2026-01-09'],
    [42, 'Test Zero Value', 'RETAIL', 6, '2026-01-10']
  ];
  for (const customer of testCustomers) {
    db.run('INSERT INTO customers (id,full_name,segment,branch_id,created_at) VALUES (?,?,?,?,?)', customer);
  }
  let applicationId = 1;
  for (let month = 1; month <= 6; month++) {
    for (let i = 1; i <= 36; i++) {
      if ((i + month) % 4 === 0) continue;
      const roll = (i * 7 + month * 3) % 10;
      const status = roll < 6 ? 'APPROVED' : roll < 8 ? 'REJECTED' : 'PENDING';
      db.run(`INSERT INTO onboarding_applications (id,customer_id,application_date,status,product_type,rejection_reason) VALUES (?,?,?,?,?,?)`,
        [applicationId++, i, `2026-${String(month).padStart(2,'0')}-${String(1 + ((i * 2) % 27)).padStart(2,'0')}`,
         status, i % 3 === 0 ? 'BUSINESS' : i % 2 === 0 ? 'CURRENT' : 'SAVINGS',
         status === 'REJECTED' ? 'Documentation incomplete' : null]);
    }
  }

  // Known-answer applications: Summit Test Branch has 10 applications, 8 of
  // which are rejected (80%), and every application status is represented.
  const testApplications = [
    [37, '2026-01-12', 'REJECTED', 'SAVINGS', 'Income verification failed'],
    [37, '2026-02-12', 'REJECTED', 'SAVINGS', 'Income verification failed'],
    [37, '2026-03-12', 'REJECTED', 'SAVINGS', 'Income verification failed'],
    [37, '2026-04-12', 'APPROVED', 'SAVINGS', null],
    [38, '2026-01-14', 'REJECTED', 'BUSINESS', 'Documentation incomplete'],
    [38, '2026-02-14', 'REJECTED', 'BUSINESS', 'Documentation incomplete'],
    [38, '2026-03-14', 'REJECTED', 'BUSINESS', 'Documentation incomplete'],
    [38, '2026-05-14', 'PENDING', 'BUSINESS', null],
    [39, '2026-04-16', 'REJECTED', 'CURRENT', 'Risk policy'],
    [42, '2026-06-18', 'REJECTED', 'SAVINGS', 'Identity check failed']
  ] as const;
  for (const [customerId, applicationDate, status, productType, rejectionReason] of testApplications) {
    db.run(
      'INSERT INTO onboarding_applications (id,customer_id,application_date,status,product_type,rejection_reason) VALUES (?,?,?,?,?,?)',
      [applicationId++, customerId, applicationDate, status, productType, rejectionReason]
    );
  }
  let transactionId = 1;
  for (let i = 1; i <= 36; i++) {
    for (let m = 1; m <= 4; m++) {
      const success = (i + m) % 6 !== 0;
      const amount = 5000 + i * 1750 + m * 2200;
      db.run(`INSERT INTO transactions (id,customer_id,transaction_date,amount,transaction_type,status) VALUES (?,?,?,?,?,?)`,
        [transactionId++, i, `2026-${String(m).padStart(2,'0')}-${String(5 + (i % 20)).padStart(2,'0')}`,
         amount, m % 2 ? 'CREDIT' : 'DEBIT', success ? 'SUCCESS' : 'FAILED']);
    }
  }

  // Known-answer transaction fixtures. Failed transactions must never affect
  // the top-customer result; zero is valid data but should not rank highly.
  const testTransactions = [
    [37, '2026-01-20', 250000, 'CREDIT', 'SUCCESS'],
    [37, '2026-02-20', 175000, 'DEBIT', 'SUCCESS'],
    [38, '2026-01-21', 220000, 'CREDIT', 'SUCCESS'],
    [38, '2026-03-21', 110000, 'DEBIT', 'SUCCESS'],
    [39, '2026-02-22', 180000, 'CREDIT', 'SUCCESS'],
    [39, '2026-04-22', 70000, 'DEBIT', 'SUCCESS'],
    [40, '2026-01-23', 999999, 'CREDIT', 'FAILED'],
    [40, '2026-02-23', 500000, 'DEBIT', 'FAILED'],
    [41, '2026-03-24', 125000, 'CREDIT', 'FAILED'],
    [42, '2026-04-25', 0, 'CREDIT', 'SUCCESS']
  ] as const;
  for (const [customerId, transactionDate, amount, transactionType, status] of testTransactions) {
    db.run(
      'INSERT INTO transactions (id,customer_id,transaction_date,amount,transaction_type,status) VALUES (?,?,?,?,?,?)',
      [transactionId++, customerId, transactionDate, amount, transactionType, status]
    );
  }
}
