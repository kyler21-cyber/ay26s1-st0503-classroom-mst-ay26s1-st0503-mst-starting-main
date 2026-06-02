import express from 'express';
import adventurerRoutes from './src/routes/adventurerRoute.js';
import dungeonRoutes from './src/routes/dungeonRoute.js';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/adventurers', adventurerRoutes);
app.use('/dungeons', dungeonRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

export default app;
