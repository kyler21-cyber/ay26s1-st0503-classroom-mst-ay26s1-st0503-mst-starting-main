# ST0503 Mid-Semester Test

Express.js + libsql + Drizzle ORM backend for the Adventurers API.

## Setup

Run all commands below from the repository root.

```bash
npm install       # install dependencies
npm run db        # create and seed the database
npm run dev       # start the dev server (auto-reloads on changes)
```

## If you face bugs with npm run db

- If `npm run db` fails with a Drizzle Kit command error, first make sure you ran `npm install` from the repository root.
- If the error still says `push` is unknown or `drizzle-kit` cannot be found, run `npm install -D drizzle-kit@latest` and then retry `npm run db`.
- If the database looks broken or out of sync, delete `local.db` from the repository root and then run `npm run db` again. This does a hard reset of the local database.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server with auto-reload |
| `npm run db` | Reset database and seed sample data |
| `npm test` | Run tests |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/adventurers` | Register a new adventurer |
| DELETE | `/adventurers/:adventurer_id` | Remove an adventurer |
| PUT | `/adventurers/:adventurer_id` | Update an adventurer's stats |
| GET | `/dungeons/hardest` | Get dungeons sorted by descending difficulty |
| GET | `/dungeons/clear?party_id=<int>` | Get clearable dungeons for a party |

## Files You Should Edit

These are the files where you write your answers. Look for the `// TODO: QUESTION` comments.

| File | Purpose |
|---|---|
| `src/models/adventurerModel.js` | Database query functions for adventurers |
| `src/models/dungeonModel.js` | Database query functions for dungeons |
| `src/controllers/adventurerController.js` | Request handling and validation for adventurers |
| `src/controllers/dungeonController.js` | Request handling and validation for dungeons |
| `src/routes/adventurerRoute.js` | Route definitions for adventurers |
| `src/routes/dungeonRoute.js` | Route definitions for dungeons |

## Do Not Modify

These files are part of the project infrastructure. Modifying them may break tests or the dev environment.

| File / Folder | Why |
|---|---|
| `src/db/schema.js` | Table schema definitions (pre-configured) |
| `src/db/seed.js` | Seed data and database reset script |
| `src/db/connection.js` | Database connection setup |
| `index.js` | App entrypoint
| `drizzle.config.js` | Drizzle Kit configuration |
| `_extras/` | Tests and nodemon config |
| `.devcontainer/` | Optional dev container setup for Codespaces.
| `package.json` | Project dependencies and scripts |
