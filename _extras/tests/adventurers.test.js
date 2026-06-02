import { execSync } from 'child_process';
import request from 'supertest';

let app;

beforeAll(async () => {
  execSync('node src/db/seed.js', { stdio: 'ignore' });
  const mod = await import('../../index.js');
  app = mod.default;
});

// --- Question 1: POST /adventurers ---

describe('Question 1: POST /adventurers', () => {
  it('should return 201 with full adventurer object for valid input', async () => {
    const res = await request(app)
      .post('/adventurers')
      .send({ adventurer_name: 'Test Hero', party_id: 1, strength: 10, dexterity: 10, intelligence: 10 });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('adventurer_id');
    expect(typeof res.body.adventurer_id).toBe('number');
    expect(res.body).toHaveProperty('party_id');
    expect(typeof res.body.party_id).toBe('number');
    expect(res.body).toHaveProperty('adventurer_name', 'Test Hero');
    expect(res.body).toHaveProperty('strength', 10);
    expect(res.body).toHaveProperty('dexterity', 10);
    expect(res.body).toHaveProperty('intelligence', 10);
  });

  // it('should return 400 when adventurer_name is missing', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ party_id: 1, strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  //   expect(res.body).toHaveProperty('message');
  // });

  // it('should return 400 when party_id is missing', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ adventurer_name: 'No Party', strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when strength is missing', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ adventurer_name: 'No Str', party_id: 1, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is zero', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ adventurer_name: 'Zero Stat', party_id: 1, strength: 0, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is negative', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ adventurer_name: 'Neg Stat', party_id: 1, strength: -5, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is not an integer', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({ adventurer_name: 'Float Stat', party_id: 1, strength: 3.5, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when body is empty', async () => {
  //   const res = await request(app)
  //     .post('/adventurers')
  //     .send({});
  //   expect(res.status).toBe(400);
  // });
});

// --- Question 2: DELETE /adventurers/:adventurer_id ---

describe('Question 2: DELETE /adventurers/:adventurer_id', () => {
  it('should return 200 with message when deleting an existing adventurer', async () => {
    // Create one specifically for deletion
    const created = await request(app)
      .post('/adventurers')
      .send({ adventurer_name: 'To Be Deleted', party_id: 1, strength: 5, dexterity: 5, intelligence: 5 });
    const id = created.body.adventurer_id;

    const res = await request(app).delete(`/adventurers/${id}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message');
  });

  // it('should return 404 for a non-existent adventurer_id', async () => {
  //   const res = await request(app).delete('/adventurers/99999');
  //   expect(res.status).toBe(404);
  //   expect(res.body).toHaveProperty('message');
  // });
});

// --- Question 3: PUT /adventurers/:adventurer_id ---

describe('Question 3: PUT /adventurers/:adventurer_id', () => {
  it('should return 200 with updated adventurer for valid input', async () => {
    const res = await request(app)
      .put('/adventurers/1')
      .send({ adventurer_name: 'Aldric the Bold', party_id: 1, strength: 88, dexterity: 77, intelligence: 66 });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('adventurer_id', 1);
    expect(res.body).toHaveProperty('party_id', 1);
    expect(res.body).toHaveProperty('adventurer_name', 'Aldric the Bold');
    expect(res.body).toHaveProperty('strength', 88);
    expect(res.body).toHaveProperty('dexterity', 77);
    expect(res.body).toHaveProperty('intelligence', 66);
  });

  // it('should return 404 for a non-existent adventurer_id', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/99999')
  //     .send({ adventurer_name: 'Nobody', party_id: 1, strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(404);
  //   expect(res.body).toHaveProperty('message');
  // });

  // it('should return 400 when adventurer_name is missing', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ party_id: 1, strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  //   expect(res.body).toHaveProperty('message');
  // });

  // it('should return 400 when party_id is missing', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: 'Test', strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  //   expect(res.body).toHaveProperty('message');
  // });

  // it('should return 400 when strength is missing', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: 'Test', party_id: 1, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is zero', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: 'Test', party_id: 1, strength: 0, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is negative', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: 'Test', party_id: 1, strength: -5, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when a stat is not an integer', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: 'Test', party_id: 1, strength: 3.5, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when adventurer_name is empty string', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({ adventurer_name: '  ', party_id: 1, strength: 10, dexterity: 10, intelligence: 10 });
  //   expect(res.status).toBe(400);
  // });

  // it('should return 400 when body is empty', async () => {
  //   const res = await request(app)
  //     .put('/adventurers/1')
  //     .send({});
  //   expect(res.status).toBe(400);
  // });
});
