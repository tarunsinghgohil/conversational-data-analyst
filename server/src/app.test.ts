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
  });

  it('rejects an empty question', async () => {
    const response = await request(app).post('/api/chat').send({ question:'   ' });
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('handles unsupported questions without a query result', async () => {
    const response = await request(app).post('/api/chat').send({question:'What is the weather tomorrow?'});
    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('UNSUPPORTED_QUESTION');
    expect(response.body.data.table).toBeNull();
  });
});
