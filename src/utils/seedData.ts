import 'reflect-metadata';
import { AppDataSource } from '../config/database';
import { Country } from '../entities/Country';
import { City } from '../entities/City';
import { Airport } from '../entities/Airport';

/**
 * Sample data based on the provided airport information
 */
const seedData = async () => {
    try {
        // Initialize database connection
        await AppDataSource.initialize();
        console.log('✅ Database connection established');

        const countryRepo = AppDataSource.getRepository(Country);
        const cityRepo = AppDataSource.getRepository(City);
        const airportRepo = AppDataSource.getRepository(Airport);

        // Clear existing data (in reverse order of dependencies)
        await airportRepo.clear();
        await cityRepo.clear();
        await countryRepo.clear();
        console.log('🗑️  Cleared existing data');

        // Seed Countries
        const countries = [
            {
                id: 198,
                name: 'French Polynesia',
                country_code_two: 'PF',
                country_code_three: 'PYF',
                mobile_code: 689,
                continent_id: 6,
            },
            {
                id: 9,
                name: 'Australia',
                country_code_two: 'AU',
                country_code_three: 'AUS',
                mobile_code: 61,
                continent_id: 6,
            },
            {
                id: 51,
                name: 'Egypt',
                country_code_two: 'EG',
                country_code_three: 'EGY',
                mobile_code: 20,
                continent_id: 1,
            },
            {
                id: 162,
                name: 'Somalia',
                country_code_two: 'SO',
                country_code_three: 'SOM',
                mobile_code: 252,
                continent_id: 2,
            },
            {
                id: 3,
                name: 'Algeria',
                country_code_two: 'DZ',
                country_code_three: 'DZA',
                mobile_code: 213,
                continent_id: 2,
            },
            {
                id: 188,
                name: 'United States',
                country_code_two: 'US',
                country_code_three: 'USA',
                mobile_code: 1,
                continent_id: 4,
            },
            {
                id: 76,
                name: 'India',
                country_code_two: 'IN',
                country_code_three: 'IND',
                mobile_code: 91,
                continent_id: 1,
            },
        ];

        await countryRepo.save(countries);
        console.log(`✅ Seeded ${countries.length} countries`);

        // Seed Cities
        const cities = [
            { id: 47868, name: 'Anaa', country_id: 198, is_active: true, lat: -17.3526, long: -145.509995 },
            { id: 47869, name: 'Arrabury', country_id: 9, is_active: true, lat: -26.69639, long: 141.048718 },
            { id: 47870, name: 'El Arish', country_id: 51, is_active: true, lat: 31.078565, long: 33.836791 },
            { id: 47871, name: 'Adado', country_id: 162, is_active: true, lat: 6.095802, long: 46.6375 },
            { id: 2074, name: 'Annaba', country_id: 3, is_active: true, lat: 36.826781, long: 7.81334 },
            { id: 47872, name: 'Apalachicola', country_id: 188, is_active: true, lat: 29.72750092, long: -85.02749634 },
            { id: 436, name: 'Agra', country_id: 76, is_active: true, lat: 27.18, long: 78.02 },
        ];

        await cityRepo.save(cities);
        console.log(`✅ Seeded ${cities.length} cities`);

        // Seed Airports
        const airports = [
            {
                id: 1,
                icao_code: 'NTGA',
                iata_code: 'AAA',
                name: 'Anaa Airport',
                type: 'medium_airport',
                city_id: 47868,
                latitude_deg: -17.3526,
                longitude_deg: -145.509995,
                elevation_ft: 10,
            },
            {
                id: 2,
                icao_code: 'YARY',
                iata_code: 'AAB',
                name: 'Arrabury Airport',
                type: 'small_airport',
                city_id: 47869,
                latitude_deg: -26.69639,
                longitude_deg: 141.048718,
                elevation_ft: 334,
            },
            {
                id: 3,
                icao_code: 'HEAR',
                iata_code: 'AAC',
                name: 'El Arish International Airport',
                type: 'medium_airport',
                city_id: 47870,
                latitude_deg: 31.078565,
                longitude_deg: 33.836791,
                elevation_ft: 118,
            },
            {
                id: 4,
                icao_code: 'AAD',
                iata_code: 'AAD',
                name: 'Adado Airport',
                type: 'small_airport',
                city_id: 47871,
                latitude_deg: 6.095802,
                longitude_deg: 46.6375,
                elevation_ft: 1001,
            },
            {
                id: 5,
                icao_code: 'DABB',
                iata_code: 'AAE',
                name: 'Annaba Rabah Bitat Airport',
                type: 'medium_airport',
                city_id: 2074,
                latitude_deg: 36.826781,
                longitude_deg: 7.81334,
                elevation_ft: 16,
            },
            {
                id: 6,
                icao_code: 'KAAF',
                iata_code: 'AAF',
                name: 'Apalachicola Regional Airport',
                type: 'small_airport',
                city_id: 47872,
                latitude_deg: 29.72750092,
                longitude_deg: -85.02749634,
                elevation_ft: 20,
            },
            {
                id: 145,
                icao_code: 'VIAG',
                iata_code: 'AGR',
                name: 'Agra Airport / Agra Air Force Station',
                type: 'medium_airport',
                city_id: 436,
                latitude_deg: 27.157683,
                longitude_deg: 77.960942,
                elevation_ft: 551,
            },
        ];

        await airportRepo.save(airports);
        console.log(`✅ Seeded ${airports.length} airports`);

        console.log('\n🎉 Database seeding completed successfully!\n');
        console.log('Sample IATA codes to test:');
        console.log('  - AAA (Anaa Airport)');
        console.log('  - AAB (Arrabury Airport)');
        console.log('  - AGR (Agra Airport)');
        console.log('  - AAF (Apalachicola Regional Airport)\n');

        await AppDataSource.destroy();
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
