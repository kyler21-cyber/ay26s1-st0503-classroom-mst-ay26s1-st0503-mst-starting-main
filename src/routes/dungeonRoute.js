// Import 3rd Party Modules
import { Router } from 'express';

// Import Controllers
import * as dungeonController from '../controllers/dungeonController.js';

// Initiate Router
const router = Router();

// Routes
router.get('/hardest', dungeonController.getTopHardest);   // [Q4]
router.get('/clear', dungeonController.getClear);         // [Q5]

// Export Routes
export default router;
