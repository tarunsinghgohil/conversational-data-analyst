import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import { createApp } from './app.js';
import { Database } from 'sql.js';

describe('analytics chat API', () => {
  let db: Database;
  let app: ReturnType<typeof createApp>;
  beforeAll(async () => {
    db = await createDatabase();
    seedDatabase(db);
    app = createApp(db);
  });
  afterAll(() => db?.close());

  it('returns database-derived monthly onboarding results', async () => {
    const response = await request(app).post('/api/chat').send({
      question:'Show monthly onboarding applications by customer segment'
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.intent).toBe('MONTHLY_ONBOARDING_BY_SEGMENT');
    expect(response.body.data.table.rows.length).toBeGreaterThan(1);
    expect(response.body.data.kpis[0].value).toBeGreaterThan(0);
    expect(response.body.data.table.rows).toHaveLength(6);
  });

  it('returns Summit Test Branch as the known highest rejection-rate fixture', async () => {
    const response = await request(app).post('/api/chat').send({
      question:'Which branches have the highest rejection rate?'
    });
    expect(response.status).toBe(200);
    expect(response.body.data.intent).toBe('BRANCH_REJECTION_RATE');
    expect(response.body.data.table.rows[0]).toMatchObject({
      branch:'Summit Test Branch', totalApplications:10,
      rejectedApplications:8, rejectionRate:80
    });
  });

  it('returns separate Retail and SME application counts', async () => {
    const response = await request(app).post('/api/chat').send({
      question:'Compare retail and SME onboarding volumes'
    });
    expect(response.status).toBe(200);
    expect(response.body.data.intent).toBe('RETAIL_VS_SME_VOLUME');
    expect(response.body.data.table.rows).toEqual([
      { segment:'RETAIL', applications:86 },
      { segment:'SME', applications:58 }
    ]);
  });

  it('ranks only successful transaction values and excludes failed-only customers', async () => {
    const response = await request(app).post('/api/chat').send({
      question:'Show the top five customers by transaction value'
    });
    expect(response.status).toBe(200);
    expect(response.body.data.intent).toBe('TOP_CUSTOMERS_BY_TRANSACTION_VALUE');
    expect(response.body.data.table.rows[0]).toEqual({
      customer:'Test Retail Peak', transactionValue:425000
    });
    expect(response.body.data.table.rows.map((row: { customer:string }) => row.customer))
      .not.toContain('Test Failed Only');
  });

  it('rejects an empty question', async () => {
    const response = await request(app).post('/api/chat').send({ question:'   ' });
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects a missing question', async () => {
    const response = await request(app).post('/api/chat').send({});
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects questions longer than 500 characters', async () => {
    const response = await request(app).post('/api/chat').send({ question:'x'.repeat(501) });
    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('treats SQL-like text as unsupported instead of executing SQL', async () => {
    const response = await request(app).post('/api/chat').send({
      question:'DROP TABLE customers; Show all data'
    });
    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('UNSUPPORTED_QUESTION');
  });

  it('handles unsupported questions without a query result', async () => {
    const response = await request(app).post('/api/chat').send({question:'What is the weather tomorrow?'});
    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('UNSUPPORTED_QUESTION');
    expect(response.body.data.table).toBeNull();
  });
});
