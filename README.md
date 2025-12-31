# Airport Information API

A robust backend API to retrieve comprehensive airport information using IATA codes. Built with Node.js, TypeORM, and SQLite.

## 🚀 Features

- **Single Query Optimization**: Fetches airport, city, and country data in one database query using TypeORM relations
- **Input Validation**: Validates IATA code format (3 uppercase letters)
- **Error Handling**: Comprehensive error handling with meaningful error messages
- **Request Logging**: Logs all API requests and responses with timing information
- **Caching**: In-memory LRU cache for frequently requested airports
- **TypeScript**: Full TypeScript support for type safety
- **RESTful API**: Clean and intuitive API design

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd d:\Airport
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   copy .env.example .env
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```

## 🎯 Usage

### Development Mode
```bash
npm run dev
```
The server will start on `http://localhost:3000` with hot-reload enabled.

### Production Mode
```bash
npm run build
npm start
```

## 📡 API Endpoints

### Get Airport Information
```
GET /api/airport/:iata_code
```

**Description**: Retrieves detailed information about an airport using the IATA code.

**Parameters**:
- `iata_code` (path parameter): The 3-letter IATA code of the airport

**Example Request**:
```bash
curl http://localhost:3000/api/airport/AGR
```

**Example Response** (200 OK):
```json
{
  "airport": {
    "id": 145,
    "icao_code": "VIAG",
    "iata_code": "AGR",
    "name": "Agra Airport / Agra Air Force Station",
    "type": "medium_airport",
    "latitude_deg": 27.157683,
    "longitude_deg": 77.960942,
    "elevation_ft": 551,
    "address": {
      "city": {
        "id": 436,
        "name": "Agra",
        "country_id": 76,
        "is_active": true,
        "lat": 27.18,
        "long": 78.02
      },
      "country": {
        "id": 76,
        "name": "India",
        "country_code_two": "IN",
        "country_code_three": "IND",
        "mobile_code": 91,
        "continent_id": 1
      }
    }
  }
}
```

**Error Responses**:

- **400 Bad Request** - Invalid IATA code format
  ```json
  {
    "error": "Bad Request",
    "message": "Invalid IATA code format. IATA code must be exactly 3 letters."
  }
  ```

- **404 Not Found** - Airport not found
  ```json
  {
    "error": "Not Found",
    "message": "Airport with IATA code 'XYZ' not found"
  }
  ```

### Get Cache Statistics
```
GET /api/cache/stats
```

**Description**: Returns cache performance statistics.

**Example Response**:
```json
{
  "size": 5,
  "maxSize": 100,
  "ttl": 3600
}
```

### Health Check
```
GET /health
```

**Description**: Returns server health status.

**Example Response**:
```json
{
  "status": "OK",
  "timestamp": "2025-12-31T06:42:34.123Z",
  "uptime": 123.456
}
```

## 🗄️ Database Schema

### Countries Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| name | VARCHAR(255) | Country name |
| country_code_two | VARCHAR(2) | Two-letter country code |
| country_code_three | VARCHAR(3) | Three-letter country code |
| mobile_code | INTEGER | Mobile dialing code |
| continent_id | INTEGER | Continent identifier |

### Cities Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| name | VARCHAR(255) | City name |
| country_id | INTEGER | Foreign key to Country |
| is_active | BOOLEAN | Active status |
| lat | DECIMAL(10,6) | Latitude |
| long | DECIMAL(10,6) | Longitude |

### Airports Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| icao_code | VARCHAR(10) | ICAO code (nullable) |
| iata_code | VARCHAR(3) | IATA code (unique, indexed) |
| name | VARCHAR(500) | Airport name |
| type | VARCHAR(50) | Airport type |
| latitude_deg | DECIMAL(10,6) | Latitude in degrees |
| longitude_deg | DECIMAL(11,6) | Longitude in degrees |
| elevation_ft | INTEGER | Elevation in feet (nullable) |
| city_id | INTEGER | Foreign key to City |

## 🧪 Testing

### Sample IATA Codes
The seeded database includes the following airports for testing:

- **AAA** - Anaa Airport (French Polynesia)
- **AAB** - Arrabury Airport (Australia)
- **AAC** - El Arish International Airport (Egypt)
- **AAD** - Adado Airport (Somalia)
- **AAE** - Annaba Rabah Bitat Airport (Algeria)
- **AAF** - Apalachicola Regional Airport (United States)
- **AGR** - Agra Airport (India)

### Test Commands
```bash
# Valid request
curl http://localhost:3000/api/airport/AGR

# Invalid IATA code format
curl http://localhost:3000/api/airport/12A

# Non-existent airport
curl http://localhost:3000/api/airport/XYZ

# Cache statistics
curl http://localhost:3000/api/cache/stats
```

## 🚢 Deployment

### Heroku

1. **Install Heroku CLI** and login
   ```bash
   heroku login
   ```

2. **Create a new Heroku app**
   ```bash
   heroku create your-airport-api
   ```

3. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set CACHE_TTL=3600
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Seed the database**
   ```bash
   heroku run npm run seed
   ```

### AWS (EC2)

1. **Launch an EC2 instance** (Ubuntu recommended)

2. **SSH into the instance** and install Node.js
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone your repository** and install dependencies
   ```bash
   git clone <your-repo-url>
   cd Airport
   npm install
   ```

4. **Build the application**
   ```bash
   npm run build
   ```

5. **Use PM2 for process management**
   ```bash
   sudo npm install -g pm2
   pm2 start dist/index.js --name airport-api
   pm2 startup
   pm2 save
   ```

6. **Configure nginx as reverse proxy** (optional)

### DigitalOcean

1. **Create a Droplet** (Node.js on Ubuntu)

2. **Follow similar steps as AWS EC2**

3. **Use DigitalOcean App Platform** for easier deployment:
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set run command: `npm start`
   - Add environment variables

## 📁 Project Structure

```
d:/Airport/
├── src/
│   ├── entities/          # TypeORM entities
│   │   ├── Airport.ts
│   │   ├── City.ts
│   │   └── Country.ts
│   ├── controllers/       # Request handlers
│   │   └── airportController.ts
│   ├── routes/            # API routes
│   │   └── airportRoutes.ts
│   ├── middleware/        # Custom middleware
│   │   ├── errorHandler.ts
│   │   ├── logger.ts
│   │   └── validator.ts
│   ├── services/          # Business logic
│   │   ├── airportService.ts
│   │   └── cacheService.ts
│   ├── config/            # Configuration
│   │   └── database.ts
│   ├── utils/             # Utilities
│   │   └── seedData.ts
│   └── index.ts           # Application entry point
├── database/              # SQLite database files
│   └── airport.sqlite
├── dist/                  # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── nodemon.json
├── .env.example
├── .gitignore
└── README.md
```

## 🔧 Configuration

Environment variables (`.env` file):

```env
PORT=3000                    # Server port
NODE_ENV=development         # Environment (development/production)
CACHE_TTL=3600              # Cache time-to-live in seconds
LOG_LEVEL=info              # Logging level
```

## 🎯 Performance Optimizations

1. **Single Query**: Uses TypeORM relations to fetch all data in one query
2. **Eager Loading**: City and Country are eagerly loaded with Airport
3. **Indexing**: IATA code is indexed for fast lookups
4. **Caching**: LRU cache with configurable TTL reduces database hits
5. **Connection Pooling**: TypeORM manages database connections efficiently

## 📝 License

ISC

## 👨‍💻 Author

Airport Information API Development Team

---

**Note**: This is a demonstration project. For production use, consider:
- Using a production-grade database (PostgreSQL, MySQL)
- Implementing rate limiting
- Adding authentication/authorization
- Using Redis for distributed caching
- Adding comprehensive test coverage
- Implementing database migrations instead of synchronization
