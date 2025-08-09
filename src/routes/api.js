import express from 'express';
import itemRoutes from './itemRoutes.js';

const router = express.Router();

// Mount item routes at /items
router.use('/items', itemRoutes);

// API Information route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the API',
    version: '1.0.0',
    endpoints: {
      items: '/api/items',
      health: '/health',
    },
  });
});

export default router;
