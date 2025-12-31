import { Request, Response, NextFunction } from 'express';
import { AirportService } from '../services/airportService';
import { CacheService } from '../services/cacheService';

const airportService = new AirportService();
const cacheService = new CacheService(
    parseInt(process.env.CACHE_TTL || '3600')
);

/**
 * Get airport information by IATA code
 */
export const getAirport = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const iata_code = req.params.iata_code as string;
        const cacheKey = `airport:${iata_code.toUpperCase()}`;

        // Check cache first
        const cachedData = cacheService.get(cacheKey);
        if (cachedData) {
            console.log(`🚀 Cache hit for ${iata_code}`);
            res.json(cachedData);
            return;
        }

        // Fetch from database
        const airportData = await airportService.getAirportByIataCode(iata_code);

        if (!airportData) {
            res.status(404).json({
                error: 'Not Found',
                message: `Airport with IATA code '${iata_code.toUpperCase()}' not found`,
            });
            return;
        }

        // Cache the result
        cacheService.set(cacheKey, airportData);

        res.json(airportData);
    } catch (error) {
        next(error);
    }
};

/**
 * Get cache statistics (for monitoring)
 */
export const getCacheStats = (req: Request, res: Response): void => {
    res.json(cacheService.getStats());
};
