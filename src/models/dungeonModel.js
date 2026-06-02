// Import 3rd Party Modules
import { eq, and, gte, desc, sql } from 'drizzle-orm';
import { db } from '../db/connection.js';
import { adventurers, dungeons } from '../db/schema.js';

// TODO: QUESTION 4 Model
const totalScore = sql`${adventurers.orc_strength} + ${adventurers.chest_dexterity} + ${adventurers.portal_intelligence}`;

//[Q4] 
export const findTopHardest = async (limit) => {
  return await db.select().from(adventurers)
    .orderBy(desc(totalScore), adventurers.adventurer_id)
    .limit(limit);
};

