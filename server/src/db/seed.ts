import { Database } from 'sql.js';
import { schemaSql } from './schema.js';

export function seedDatabase(db: Database): void {
  db.exec('DROP TABLE IF EXISTS transactions; DROP TABLE IF EXISTS onboarding_applications; DROP TABLE IF EXISTS customers; DROP TABLE IF EXISTS branches;');
  db.exec(schemaSql);
  const branches = [
    [1,'Central Banking','Mumbai','West'], [2,'North Avenue','Delhi','North'],
    [3,'Harbour Branch','Chennai','South'], [4,'Garden City','Bengaluru','South'],
    [5,'River Gate','Kolkata','East']
  ];
  for (const b of branches) db.run('INSERT INTO branches (id,name,city,region) VALUES (?,?,?,?)', b);
  const segments = ['RETAIL','RETAIL','RETAIL','SME','SME','CORPORATE'];
  for (let i = 1; i <= 36; i++) {
    const segment = segments[(i - 1) % segments.length];
    db.run('INSERT INTO customers (id,full_name,segment,branch_id,created_at) VALUES (?,?,?,?,?)',
      [i, `Synthetic Customer ${i}`, segment, ((i - 1) % 5) + 1, `2025-${String(1 + ((i - 1) % 12)).padStart(2,'0')}-10`]);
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
}
