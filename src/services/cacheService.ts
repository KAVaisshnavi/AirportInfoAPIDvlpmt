/**
 * Simple in-memory LRU cache for airport data
 */
export class CacheService {
    private cache: Map<string, { data: any; timestamp: number }> = new Map();
    private ttl: number;
    private maxSize: number = 100;

    constructor(ttlSeconds: number = 3600) {
        this.ttl = ttlSeconds * 1000; // Convert to milliseconds
    }

    /**
     * Get cached data by key
     */
    get(key: string): any | null {
        const cached = this.cache.get(key);

        if (!cached) {
            return null;
        }

        // Check if cache has expired
        if (Date.now() - cached.timestamp > this.ttl) {
            this.cache.delete(key);
            return null;
        }

        return cached.data;
    }

    /**
     * Set cache data with current timestamp
     */
    set(key: string, data: any): void {
        // Implement simple LRU: if cache is full, remove oldest entry
        if (this.cache.size >= this.maxSize) {
            const firstKey = this.cache.keys().next().value;
            if (firstKey) {
                this.cache.delete(firstKey);
            }
        }

        this.cache.set(key, {
            data,
            timestamp: Date.now(),
        });
    }

    /**
     * Clear all cached data
     */
    clear(): void {
        this.cache.clear();
    }

    /**
     * Get cache statistics
     */
    getStats() {
        return {
            size: this.cache.size,
            maxSize: this.maxSize,
            ttl: this.ttl / 1000,
        };
    }
}
