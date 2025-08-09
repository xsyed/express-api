import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';

import { errorHandler, notFound } from './middleware/errorMiddleware.js';
import apiRoutes from './routes/api.js';

// Initialize Express app
const app = express();

// Apply middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(morgan('dev')); // HTTP request logger
app.use(express.json()); // Parse JSON request body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded request body

// Routes
app.use('/api', apiRoutes);

// Add a health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

export default app;
