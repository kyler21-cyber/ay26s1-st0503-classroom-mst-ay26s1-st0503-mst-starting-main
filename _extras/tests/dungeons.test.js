import { execSync } from 'child_process';
import request from 'supertest';

let app;

beforeAll(async () => {
  execSync('node src/db/seed.js', { stdio: 'ignore' });
  const mod = await import('../../index.js');
  app = mod.default;
});

// --- Question 4: GET /dungeons/hardest ---

describe('Question 4: GET /dungeons/hardest', () => {
  it('should return 200 with a non-empty array of dungeons', async () => {
    const res = await request(app).get('/dungeons/hardest');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('each dungeon should have the expected fields', async () => {
    const res = await request(app).get('/dungeons/hardest');
    expect(res.status).toBe(200);
    for (const dungeon of res.body) {
      expect(dungeon).toHaveProperty('level_id');
      expect(dungeon).toHaveProperty('level_name');
      expect(dungeon).toHaveProperty('orc_strength');
      expect(dungeon).toHaveProperty('chest_dexterity');
      expect(dungeon).toHaveProperty('portal_intelligence');
    }
  });

  it('should be sorted by combined stat sum in descending order', async () => {
    const res = await request(app).get('/dungeons/hardest');
    expect(res.status).toBe(200);
    const sums = res.body.map(
      (d) => d.orc_strength + d.chest_dexterity + d.portal_intelligence
    );
    for (let i = 0; i < sums.length - 1; i++) {
      expect(sums[i]).toBeGreaterThanOrEqual(sums[i + 1]);
    }
  });

  it('should return dungeons in descending difficulty overall', async () => {
    const res = await request(app).get('/dungeons/hardest');
    expect(res.status).toBe(200);
    const firstSum = res.body[0].orc_strength + res.body[0].chest_dexterity + res.body[0].portal_intelligence;
    const lastIndex = res.body.length - 1;
    const lastSum = res.body[lastIndex].orc_strength + res.body[lastIndex].chest_dexterity + res.body[lastIndex].portal_intelligence;
    expect(firstSum).toBeGreaterThanOrEqual(lastSum);
  });
});

// --- Question 5: GET /dungeons/clear?party_id=<int> ---

describe('Question 5: GET /dungeons/clear?party_id=<int>', () => {
  it('should return 200 with an array when valid party_id is provided', async () => {
    const res = await request(app).get('/dungeons/clear?party_id=1');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('each dungeon should have the expected fields', async () => {
    const res = await request(app).get('/dungeons/clear?party_id=1');
    expect(res.status).toBe(200);
    for (const dungeon of res.body) {
      expect(dungeon).toHaveProperty('level_id');
      expect(dungeon).toHaveProperty('level_name');
      expect(dungeon).toHaveProperty('orc_strength');
      expect(dungeon).toHaveProperty('chest_dexterity');
      expect(dungeon).toHaveProperty('portal_intelligence');
    }
  });

  it('should return an empty array when party has no adventurers', async () => {
    const res = await request(app).get('/dungeons/clear?party_id=9999');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });

  // it('should return 400 when party_id is missing', async () => {
  //   const res = await request(app).get('/dungeons/clear');
  //   expect(res.status).toBe(400);
  //   expect(res.body).toHaveProperty('message');
  // });

  // it('should return 400 when party_id is not a positive integer', async () => {
  //   const res = await request(app).get('/dungeons/clear?party_id=-1');
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when party_id is zero', async () => {
  //   const res = await request(app).get('/dungeons/clear?party_id=0');
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when party_id is non-numeric', async () => {
  //   const res = await request(app).get('/dungeons/clear?party_id=abc');
  //   expect(res.status).toBe(400);
  // });
});
