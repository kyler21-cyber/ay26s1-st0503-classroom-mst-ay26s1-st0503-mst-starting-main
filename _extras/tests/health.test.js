// ⚠️ DO NOT MODIFY THIS FILE — it tests the project's health endpoint.

import request from 'supertest';
import app from '../../index.js';

describe('GET /health', () => {
  it('should return 200 status code', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
  });

  it('should return JSON body containing status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.body).toMatchObject({ status: 'ok' });
  });
});
