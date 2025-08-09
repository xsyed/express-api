import express from 'express';
import {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../controllers/itemController.js';
import { validateItemRequest } from '../middleware/validationMiddleware.js';

const router = express.Router();

// Route: /api/items
router.route('/')
  .get(getItems)
  .post(validateItemRequest, createItem);

// Route: /api/items/:id
router.route('/:id')
  .get(getItemById)
  .put(validateItemRequest, updateItem)
  .delete(deleteItem);

export default router;
