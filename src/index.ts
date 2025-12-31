import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './config/database';
import airportRoutes from './routes/airportRoutes';
import { logger } from './middleware/logger';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});

// API routes
app.use('/api', airportRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Initialize database and start server
const startServer = async () => {
    try {
        // Initialize database connection
        await initializeDatabase();

        // Start Express server
        app.listen(PORT, () => {
            console.log(`
╔════════════════════════════════════════════╗
║   🛫 Airport Information API Server       ║
║                                            ║
║   Server running on port ${PORT}             ║
║   Environment: ${process.env.NODE_ENV || 'development'}              ║
║                                            ║
║   Endpoints:                               ║
║   GET /api/airport/:iata_code              ║
║   GET /api/cache/stats                     ║
║   GET /health                              ║
╚════════════════════════════════════════════╝
      `);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
