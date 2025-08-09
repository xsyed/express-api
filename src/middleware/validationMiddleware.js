/**
 * Middleware to validate item request body
 */
const validateItemRequest = (req, res, next) => {
  const { name, description } = req.body;
  const errors = [];

  // Simple validation
  if (!name) {
    errors.push('Name is required');
  }
  
  if (!description) {
    errors.push('Description is required');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  next();
};

export {
  validateItemRequest
};
