import { Router } from 'express';
import { getAirport, getCacheStats } from '../controllers/airportController';
import { validateIataCode } from '../middleware/validator';

const router = Router();

/**
 * GET /api/airport/:iata_code
 * Retrieve airport information by IATA code
 */
router.get('/airport/:iata_code', validateIataCode, getAirport);

/**
 * GET /api/cache/stats
 * Get cache statistics (for monitoring)
 */
router.get('/cache/stats', getCacheStats);

export default router;
