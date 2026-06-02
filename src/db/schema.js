// ⚠️ DO NOT MODIFY THIS FILE
// run `npm run db` to recreate the database.

/**
 * All table schemas live here. Add new tables below and run `npm run db` to apply.
 */

import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

/** Adventurers table. */
export const adventurers = sqliteTable('adventurers', {
  adventurer_id: integer('adventurer_id').primaryKey({ autoIncrement: true }),
  party_id: integer('party_id').notNull(),
  adventurer_name: text('adventurer_name', { length: 100 }).notNull(),
  strength: integer('strength').notNull(),
  dexterity: integer('dexterity').notNull(),
  intelligence: integer('intelligence').notNull(),
});

/** Dungeons table. */
export const dungeons = sqliteTable('dungeons', {
  level_id: integer('level_id').primaryKey({ autoIncrement: true }),
  level_name: text('level_name', { length: 100 }).notNull(),
  orc_strength: integer('orc_strength').notNull(),
  chest_dexterity: integer('chest_dexterity').notNull(),
  portal_intelligence: integer('portal_intelligence').notNull(),
});
