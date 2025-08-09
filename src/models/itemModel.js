/**
 * In-memory data store for items
 * In a real application, this would be replaced with a database
 */
let items = [
  { id: '1', name: 'Item 1', description: 'This is item 1', createdAt: new Date().toISOString() },
  { id: '2', name: 'Item 2', description: 'This is item 2', createdAt: new Date().toISOString() },
  { id: '3', name: 'Item 3', description: 'This is item 3', createdAt: new Date().toISOString() },
];

/**
 * Get all items
 * @returns {Array} Array of items
 */
const getAllItems = () => {
  return items;
};

/**
 * Get item by ID
 * @param {string} id - Item ID
 * @returns {Object|null} Item object or null if not found
 */
const getItemById = (id) => {
  return items.find(item => item.id === id) || null;
};

/**
 * Create a new item
 * @param {Object} itemData - Item data
 * @returns {Object} Created item
 */
const createItem = (itemData) => {
  const newItem = {
    id: Date.now().toString(),
    ...itemData,
    createdAt: new Date().toISOString(),
  };
  
  items.push(newItem);
  return newItem;
};

/**
 * Update an existing item
 * @param {string} id - Item ID
 * @param {Object} itemData - Updated item data
 * @returns {Object|null} Updated item or null if not found
 */
const updateItem = (id, itemData) => {
  const index = items.findIndex(item => item.id === id);
  
  if (index === -1) {
    return null;
  }
  
  const updatedItem = {
    ...items[index],
    ...itemData,
    id, // Ensure ID remains the same
    updatedAt: new Date().toISOString(),
  };
  
  items[index] = updatedItem;
  return updatedItem;
};

/**
 * Delete an item
 * @param {string} id - Item ID
 * @returns {boolean} True if item was deleted, false otherwise
 */
const deleteItem = (id) => {
  const initialLength = items.length;
  items = items.filter(item => item.id !== id);
  
  return items.length < initialLength;
};

export default {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
