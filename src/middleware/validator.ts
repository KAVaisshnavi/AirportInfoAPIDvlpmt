import { Request, Response, NextFunction } from 'express';

/**
 * Validate IATA code format
 * IATA codes are 3-letter uppercase codes
 */
export const validateIataCode = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const iata_code = req.params.iata_code as string;

    // Check if IATA code exists
    if (!iata_code) {
        res.status(400).json({
            error: 'Bad Request',
            message: 'IATA code is required',
        });
        return;
    }

    // Validate IATA code format (3 letters)
    const iataRegex = /^[A-Z]{3}$/i;
    if (!iataRegex.test(iata_code)) {
        res.status(400).json({
            error: 'Bad Request',
            message: 'Invalid IATA code format. IATA code must be exactly 3 letters.',
        });
        return;
    }

    next();
};
