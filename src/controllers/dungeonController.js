// TODO: QUESTION 4-5 import accordingly
import * as dungeonModel from '../models/dungeonModel.js';
import * as adventurerModel from '../models/adventurerModel.js';

// TODO: QUESTION 4 Controller
const TOP_N = 3;

export const getTopHardest = async (req, res) => {
  try {
    const result = await dungeonModel.findTopHardest(TOP_N);
    return res.status(200).json({ message: 'Top hardest retrieved', data: result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// TODO: QUESTION 5 Controller
export const getClear = async (req, res) => {
  try {
    // Validate the id query param
    const adventurer_id = Number(req.query.adventurer_id);
    if (!Number.isInteger(adventurer_id) || class_id <= 0) {
      return res.status(400).json({ error: 'id must be a positive integer' });
    } 
    // Filter - an empty array is a valid result (not a 404)
    const result = await adventurerModel.findByAdventurerId(adventurer_id);
    return res.status(200).json({ message: 'Adventurer retrieved', data: result });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};