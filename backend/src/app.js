import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.routes.js';
import categoriesRoutes from './routes/categories.routes.js';
import discussionsRoutes from './routes/discussions.routes.js';
import { submitReport } from './controllers/discussions.controller.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: '64kb' }));

app.use('/api/health', healthRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/discussions', discussionsRoutes);
app.post('/api/reports', submitReport);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
