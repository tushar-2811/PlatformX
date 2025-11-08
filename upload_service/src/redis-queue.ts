import { createClient } from "redis";
import dotenv from 'dotenv'

dotenv.config();

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

const redis = createClient({
    url: REDIS_URL,
});

redis.on('error', (err) => {
    // This event fires for connection errors and command errors
    // Keep the message concise for developer debugging
    // Avoid throwing here — let the app decide how to handle fatal errors
    console.error('Redis Client Error:', err?.message ?? err);
});

redis.on('connect', () => {
    console.log('Redis client connecting to', REDIS_URL);
});

redis.on('ready', () => {
    console.log('Redis client ready');
});

export default redis;