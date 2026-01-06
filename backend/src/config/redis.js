const Redis = require('redis');
const config = require('./config');
const logger = require('../utils/logger');

let redisClient = null;

/**
 * Redis connection configuration and management
 */
const connectRedis = async () => {
  try {
    // Skip Redis in development if not available
    if (config.isDevelopment && (!config.redis.host || config.redis.host === 'localhost')) {
      logger.warn('Redis not configured for development, skipping Redis initialization');
      return null;
    }

    // Create Redis client
    redisClient = Redis.createClient({
      url: config.redis.url,
      socket: {
        host: config.redis.host,
        port: config.redis.port,
        connectTimeout: 5000,
        lazyConnect: true,
      },
      password: config.redis.password,
      database: config.redis.db,
      retryDelayOnFailover: config.redis.retryDelayOnFailover,
      maxRetriesPerRequest: config.redis.maxRetriesPerRequest,
    });

    // Error handling
    redisClient.on('error', (error) => {
      logger.error('Redis connection error:', error);
    });

    redisClient.on('connect', () => {
      logger.info('Redis client connected');
    });

    redisClient.on('ready', () => {
      logger.info('Redis client ready');
    });

    redisClient.on('end', () => {
      logger.info('Redis client disconnected');
    });

    // Connect to Redis with timeout
    const connectPromise = redisClient.connect();
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Redis connection timeout')), 5000);
    });

    await Promise.race([connectPromise, timeoutPromise]);

    // Test connection
    await redisClient.ping();
    logger.info('Redis connected successfully');

    return redisClient;
  } catch (error) {
    logger.error('Redis connection failed:', error);
    
    // For development, continue without Redis if it's not available
    if (config.isDevelopment) {
      logger.warn('Continuing without Redis in development mode');
      return null;
    }
    
    throw error;
  }
};

/**
 * Get Redis client
 */
const getRedisClient = () => {
  return redisClient;
};

/**
 * Set a key-value pair in Redis
 */
const set = async (key, value, expireInSeconds = null) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping set operation');
    return false;
  }

  try {
    const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
    
    if (expireInSeconds) {
      await redisClient.setEx(key, expireInSeconds, serializedValue);
    } else {
      await redisClient.set(key, serializedValue);
    }
    
    return true;
  } catch (error) {
    logger.error('Redis set error:', error);
    return false;
  }
};

/**
 * Get a value from Redis
 */
const get = async (key) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping get operation');
    return null;
  }

  try {
    const value = await redisClient.get(key);
    
    if (!value) {
      return null;
    }

    // Try to parse as JSON, fallback to string
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  } catch (error) {
    logger.error('Redis get error:', error);
    return null;
  }
};

/**
 * Delete a key from Redis
 */
const del = async (key) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping delete operation');
    return false;
  }

  try {
    const result = await redisClient.del(key);
    return result > 0;
  } catch (error) {
    logger.error('Redis delete error:', error);
    return false;
  }
};

/**
 * Check if a key exists in Redis
 */
const exists = async (key) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping exists operation');
    return false;
  }

  try {
    const result = await redisClient.exists(key);
    return result === 1;
  } catch (error) {
    logger.error('Redis exists error:', error);
    return false;
  }
};

/**
 * Set expiration for a key
 */
const expire = async (key, seconds) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping expire operation');
    return false;
  }

  try {
    const result = await redisClient.expire(key, seconds);
    return result === 1;
  } catch (error) {
    logger.error('Redis expire error:', error);
    return false;
  }
};

/**
 * Increment a numeric value
 */
const incr = async (key) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping increment operation');
    return 0;
  }

  try {
    return await redisClient.incr(key);
  } catch (error) {
    logger.error('Redis increment error:', error);
    return 0;
  }
};

/**
 * Add to a list
 */
const lpush = async (key, ...values) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping list push operation');
    return 0;
  }

  try {
    const serializedValues = values.map(v => 
      typeof v === 'string' ? v : JSON.stringify(v)
    );
    return await redisClient.lPush(key, serializedValues);
  } catch (error) {
    logger.error('Redis list push error:', error);
    return 0;
  }
};

/**
 * Get from a list
 */
const lrange = async (key, start = 0, stop = -1) => {
  if (!redisClient) {
    logger.warn('Redis not available, skipping list range operation');
    return [];
  }

  try {
    const values = await redisClient.lRange(key, start, stop);
    return values.map(v => {
      try {
        return JSON.parse(v);
      } catch {
        return v;
      }
    });
  } catch (error) {
    logger.error('Redis list range error:', error);
    return [];
  }
};

/**
 * Close Redis connection
 */
const closeRedis = async () => {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
    logger.info('Redis connection closed');
  }
};

module.exports = {
  connectRedis,
  closeRedis,
  getRedisClient,
  set,
  get,
  del,
  exists,
  expire,
  incr,
  lpush,
  lrange,
};