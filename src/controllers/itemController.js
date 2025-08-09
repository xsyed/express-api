import itemModel from '../models/itemModel.js';

/**
 * Get all items
 * @route GET /api/items
 * @access Public
 */
const getItems = (req, res) => {
  const items = itemModel.getAllItems();
  res.status(200).json(items);
};

/**
 * Get single item by ID
 * @route GET /api/items/:id
 * @access Public
 */
const getItemById = (req, res) => {
  const item = itemModel.getItemById(req.params.id);
  
  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }
  
  res.status(200).json(item);
};

/**
 * Create a new item
 * @route POST /api/items
 * @access Public
 */
const createItem = (req, res) => {
  const { name, description } = req.body;
  
  if (!name || !description) {
    res.status(400);
    throw new Error('Please provide name and description');
  }
  
  const newItem = itemModel.createItem({ name, description });
  res.status(201).json(newItem);
};

/**
 * Update an existing item
 * @route PUT /api/items/:id
 * @access Public
 */
const updateItem = (req, res) => {
  const item = itemModel.getItemById(req.params.id);
  
  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }
  
  const updatedItem = itemModel.updateItem(req.params.id, req.body);
  res.status(200).json(updatedItem);
};

/**
 * Delete an item
 * @route DELETE /api/items/:id
 * @access Public
 */
const deleteItem = (req, res) => {
  const item = itemModel.getItemById(req.params.id);
  
  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }
  
  const deleted = itemModel.deleteItem(req.params.id);
  
  if (deleted) {
    res.status(200).json({ message: 'Item removed' });
  } else {
    res.status(500);
    throw new Error('Failed to delete item');
  }
};

export {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
