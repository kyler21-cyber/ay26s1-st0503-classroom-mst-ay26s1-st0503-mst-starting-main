// ⚠️ DO NOT MODIFY THIS FILE — this adds seed data to the tables.

/**
 * Seed data and database reset script. Run with: npm run db
 *
 * To add your own seed data:
 *   1. Import your table schema from './schema.js'
 *   2. Add a sample data array
 *   3. Insert it inside the seed() function with db.insert()
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// Import your table schemas here
import { adventurers, dungeons } from './schema.js';

// --- Seed data ---

/** Sample adventurers inserted when the database is reset. */
const sampleAdventurers = [
  // Party 1 — balanced frontline squad
  { party_id: 1, adventurer_name: 'Aldric the Bold', strength: 18, dexterity: 9, intelligence: 5 },
  { party_id: 1, adventurer_name: 'Syra Swifthand', strength: 7, dexterity: 16, intelligence: 11 },
  { party_id: 1, adventurer_name: 'Mira the Keen', strength: 10, dexterity: 12, intelligence: 14 },
  // Party 2 — magic-heavy party
  { party_id: 2, adventurer_name: 'Wazoo the Wise', strength: 3, dexterity: 4, intelligence: 24 },
  { party_id: 2, adventurer_name: 'Elara Moonwhisper', strength: 6, dexterity: 10, intelligence: 20 },
  { party_id: 2, adventurer_name: 'Fenwick the Frail', strength: 4, dexterity: 7, intelligence: 18 },
  // Party 3 — brute-force party
  { party_id: 3, adventurer_name: 'Gorath Ironfist', strength: 22, dexterity: 5, intelligence: 3 },
  { party_id: 3, adventurer_name: 'Brunhild Stonewall', strength: 20, dexterity: 8, intelligence: 6 },
  { party_id: 3, adventurer_name: 'Tormund Axebane', strength: 16, dexterity: 11, intelligence: 4 },
];

/** Sample dungeons inserted when the database is reset. */
const sampleDungeons = [
  { level_name: 'Aegis Cave', orc_strength: 3, chest_dexterity: 2, portal_intelligence: 1 },
  { level_name: 'Ancient Cave', orc_strength: 5, chest_dexterity: 3, portal_intelligence: 4 },
  { level_name: 'Mossy Tunnel', orc_strength: 4, chest_dexterity: 3, portal_intelligence: 2 },
  { level_name: 'Goblin Warren', orc_strength: 6, chest_dexterity: 5, portal_intelligence: 3 },
  { level_name: 'Flooded Crypt', orc_strength: 7, chest_dexterity: 6, portal_intelligence: 5 },
  { level_name: 'Ember Hollow', orc_strength: 8, chest_dexterity: 4, portal_intelligence: 7 },
  { level_name: 'Shadow Depths', orc_strength: 10, chest_dexterity: 8, portal_intelligence: 6 },
  { level_name: 'Venomfang Lair', orc_strength: 9, chest_dexterity: 10, portal_intelligence: 8 },
  { level_name: 'Iron Bastion', orc_strength: 12, chest_dexterity: 7, portal_intelligence: 9 },
  { level_name: 'Wraithbone Sanctum', orc_strength: 11, chest_dexterity: 9, portal_intelligence: 11 },
  { level_name: 'Frostbite Cavern', orc_strength: 13, chest_dexterity: 11, portal_intelligence: 10 },
  { level_name: 'Infernal Pit', orc_strength: 15, chest_dexterity: 12, portal_intelligence: 10 },
  { level_name: 'Sunken Citadel', orc_strength: 14, chest_dexterity: 13, portal_intelligence: 12 },
  { level_name: 'Bloodmire Depths', orc_strength: 16, chest_dexterity: 14, portal_intelligence: 11 },
  { level_name: 'Ebon Spire', orc_strength: 17, chest_dexterity: 10, portal_intelligence: 15 },
  { level_name: 'Dreadhollow Keep', orc_strength: 15, chest_dexterity: 15, portal_intelligence: 14 },
  { level_name: 'Abyssal Rift', orc_strength: 18, chest_dexterity: 16, portal_intelligence: 13 },
  { level_name: 'Obsidian Throne', orc_strength: 19, chest_dexterity: 17, portal_intelligence: 16 },
  { level_name: 'Dragonmaw Forge', orc_strength: 20, chest_dexterity: 15, portal_intelligence: 18 },
  { level_name: 'Vormath Core', orc_strength: 20, chest_dexterity: 18, portal_intelligence: 20 },
];

// --- Seed function ---

/** Insert seed data into the database. */
export async function seed(db) {
  await db.insert(adventurers).values(sampleAdventurers);
  console.log(`  Inserted ${sampleAdventurers.length} adventurers`);

  await db.insert(dungeons).values(sampleDungeons);
  console.log(`  Inserted ${sampleDungeons.length} dungeons`);
}

// --- Database reset (no need to modify below) ---

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

const dbUrl = 'file:local.db';
const dbPath = dbUrl.replace('file:', '');
const absoluteDbPath = path.resolve(projectRoot, dbPath);

async function resetDatabase() {
  try {
    // Step 1 — Delete the old database file
    if (fs.existsSync(absoluteDbPath)) {
      fs.unlinkSync(absoluteDbPath);
      console.log(`Deleted old database: ${dbPath}`);
    }

    // Step 2 — Recreate tables from schema.js
    console.log('Creating tables from schema...');
    execSync('npm exec drizzle-kit -- push', {
      cwd: projectRoot,
      stdio: 'inherit',
    });

    // Step 3 — Insert seed data
    console.log('Seeding database...');
    const { db } = await import('./connection.js');
    await seed(db);

    console.log('Done! Database is ready.');
  } catch (error) {
    console.error('Failed to reset database:', error.message);
    process.exit(1);
  }
}

resetDatabase();
