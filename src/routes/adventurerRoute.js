// Import 3rd Party Modules
import { Router } from 'express';

// Import Controllers
import * as adventurerController from '../controllers/adventurerController.js'
// Initiate Router
const router = Router();

// Routes
router.post('/', adventurerController.createAdventurer);                       // [Q1]
router.delete('/:adventurer_id', adventurerController.deleteAdventurer);            // [Q2]
router.put('/:adventurer_id', adventurerController.updateAdventurer);               // [Q3]

// Export Routes
export default router;
