import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import dotenv from 'dotenv';
import apiRoutes from './routes/api';
import { errorHandler } from './middlewares/errorHandler';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security settings
app.use(helmet({
  crossOriginResourcePolicy: false, // allow images to load across origins
}));
app.use(cors({
  origin: '*', // in production, limit to specific frontend URLs
  credentials: true,
}));

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Expose static files
const publicDir = path.join(__dirname, '../public');
app.use('/uploads', express.static(path.join(publicDir, 'uploads')));

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

// API routes
app.use('/api', apiRoutes);

// Global Error Handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 New ERA Convent School Backend API Server is running on port ${PORT}`);
});

export default app;
