import { eq } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { adventurers } from '../db/schema.js';

// [Q1] Insert a class and return the created row.
export const create = async (data) => {
  const rows = await db.insert(adventurers).values(data).returning();
  return rows[0];
};

// [Q2] Delete a class by class_id; returns the removed row, or undefined.
export const remove = async (adventurer_id) => {
  const rows = await db.delete(adventurers)
    .where(eq(adventurers.adventurer_id, adventurer_id))
    .returning();
  return rows[0];
};

// [Q3] Update a class by class_id; returns the updated row, or undefined.
export const update = async (adventurer_id, data) => {
  const rows = await db.update(adventurers).set(data)
    .where(eq(adventurers.adventurer_id, adventurer_id))
    .returning();
  return rows[0];
};

//Q5
export const findByAdventurerId = async (adventurer_id) => {
  return await db.select().from(adventurers)
    .where(eq(adventurers.adventurer_id, adventurer_id))
    .orderBy(adventurers.adventurer_id);
};