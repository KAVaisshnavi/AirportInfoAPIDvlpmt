import { DataSource } from 'typeorm';
import { Airport } from '../entities/Airport';
import { City } from '../entities/City';
import { Country } from '../entities/Country';
import * as path from 'path';

export const AppDataSource = new DataSource({
    type: 'sqlite',
    database: path.join(__dirname, '../../database/airport.sqlite'),
    entities: [Airport, City, Country],
    synchronize: true, // Auto-create tables (use migrations in production)
    logging: process.env.NODE_ENV === 'development',
});

export const initializeDatabase = async () => {
    try {
        await AppDataSource.initialize();
        console.log('✅ Database connection established successfully');
    } catch (error) {
        console.error('❌ Error during database initialization:', error);
        throw error;
    }
};
