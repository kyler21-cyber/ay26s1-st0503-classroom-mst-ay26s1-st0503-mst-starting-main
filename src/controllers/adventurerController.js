// Import Models
import * as adventurerModel from '../models/adventurerModel.js';

// [Q1] POST /classes - create a class.
export const createAdventurer = async (req, res) => {
  try {
    // Read and validate the body - all four fields required
    const { party_id, adventurer_name, strength, dexterity, intelligence } = req.body;
    if (!Number.isInteger(party_id) || party_id <= 0) {
      return res.status(400).json({ error: 'party_id must be an integer' });
    }
    if (typeof adventurer_name !== 'string' || adventurer_name.trim() === '') {
      return res.status(400).json({ error: 'adventurer_name is required' });
    }
    if (!Number.isInteger(strength) || strength <= 0) {
      return res.status(400).json({ error: 'strength must be an integer' });
    }
    if (!Number.isInteger(dexterity) || dexterity <= 0) {
      return res.status(400).json({ error: 'dexterity must be an integer' });
    }
    if (!Number.isInteger(intelligence) || intelligence <= 0) {
      return res.status(400).json({ error: 'intelligence must be an integer' });
    }
    // Create
    const newAdventurer = await adventurerModel.create({ party_id, adventurer_name, strength, dexterity, intelligence });
    // Success
    return res.status(201).json({ message: 'Adventurer successfully registered', data: newAdventurer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// [Q2] 
export const deleteAdventurer = async (req, res) => {
  try {
    // Validate the class_id
    const adventurer_id = Number(req.params.adventurer_id);
    if (!Number.isInteger(adventurer_id) || adventurer_id <= 0) {
      return res.status(400).json({ error: 'adventurer_id must be a positive integer' });
    }
    // Delete - 404 if not found
    const removed = await adventurerModel.remove(adventurer_id);
    if (!removed) {
      return res.status(404).json({ error: 'adventurer_id not found' });
    }
    // Success
    return res.status(200).json({ message: `Adventurer ${adventurer_id} deleted successfully` });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

// [Q3] PUT /classes/:class_id - full update of a class.
export const updateAdventurer = async (req, res) => {
  try {
    // Validate the class_id
    const adventurer_id = Number(req.params.adventurer_id);
    if (!Number.isInteger(adventurer_id) || adventurer_id <= 0) {
      return res.status(400).json({ error: 'adventurer_id must be a positive integer' });
    }
    // Read and validate the body - all four fields required
    const { party_id, adventurer_name, strength, dexterity, intelligence } = req.body;
    if (!Number.isInteger(party_id) || party_id <= 0) {
      return res.status(400).json({ error: 'party_id must be an integer' });
    }
    if (typeof adventurer_name !== 'string' || adventurer_name.trim() === '') {
      return res.status(400).json({ error: 'adventurer_name is required' });
    }
    if (!Number.isInteger(strength) || strength <= 0) {
      return res.status(400).json({ error: 'strength must be an integer' });
    }
    if (!Number.isInteger(dexterity) || dexterity <= 0) {
      return res.status(400).json({ error: 'dexterity must be an integer' });
    }
    if (!Number.isInteger(intelligence) || intelligence <= 0) {
      return res.status(400).json({ error: 'intelligence must be an integer' });
    }
    // Update - 404 if not found
    const updated = await adventurerModel.update(adventurer_id, { party_id, adventurer_name, strength, dexterity, intelligence });
    if (!updated) {
      return res.status(404).json({ error: 'Adventurer not found' });
    }
    // Success
    return res.status(200).json({ message: 'Adventurer updated', data: updated });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

