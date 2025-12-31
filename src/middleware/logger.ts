import { Request, Response, NextFunction } from 'express';

/**
 * Request logging middleware
 */
export const logger = (req: Request, res: Response, next: NextFunction): void => {
    const startTime = Date.now();

    // Log request
    console.log(`➡️  ${req.method} ${req.path}`, {
        params: req.params,
        query: req.query,
        timestamp: new Date().toISOString(),
    });

    // Log response when finished
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const logLevel = res.statusCode >= 400 ? '❌' : '✅';

        console.log(`${logLevel} ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
    });

    next();
};
