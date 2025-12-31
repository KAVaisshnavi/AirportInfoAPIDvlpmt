import { AppDataSource } from '../config/database';
import { Airport } from '../entities/Airport';

export class AirportService {
    private airportRepository = AppDataSource.getRepository(Airport);

    /**
     * Fetch airport information by IATA code with nested city and country data
     * Uses a single query with eager loading and relations
     */
    async getAirportByIataCode(iataCode: string) {
        const airport = await this.airportRepository.findOne({
            where: { iata_code: iataCode.toUpperCase() },
            relations: ['city', 'city.country'], // Load city and country in single query
        });

        if (!airport) {
            return null;
        }

        // Transform to match the required response format
        return {
            airport: {
                id: airport.id,
                icao_code: airport.icao_code,
                iata_code: airport.iata_code,
                name: airport.name,
                type: airport.type,
                latitude_deg: airport.latitude_deg,
                longitude_deg: airport.longitude_deg,
                elevation_ft: airport.elevation_ft,
                address: {
                    city: airport.city
                        ? {
                            id: airport.city.id,
                            name: airport.city.name,
                            country_id: airport.city.country_id,
                            is_active: airport.city.is_active,
                            lat: airport.city.lat,
                            long: airport.city.long,
                        }
                        : null,
                    country: airport.city?.country
                        ? {
                            id: airport.city.country.id,
                            name: airport.city.country.name,
                            country_code_two: airport.city.country.country_code_two,
                            country_code_three: airport.city.country.country_code_three,
                            mobile_code: airport.city.country.mobile_code,
                            continent_id: airport.city.country.continent_id,
                        }
                        : null,
                },
            },
        };
    }
}
