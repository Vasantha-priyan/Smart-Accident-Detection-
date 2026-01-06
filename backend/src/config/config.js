require('dotenv').config();

/**
 * Application configuration
 * Centralizes all environment variables and configuration settings
 */
const config = {
  // Environment
  env: process.env.NODE_ENV || 'development',
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',

  // Server configuration
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
    host: process.env.HOST || 'localhost',
  },

  // Database configuration
  database: {
    url: process.env.DATABASE_URL,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    name: process.env.DB_NAME || 'smart_accident_db',
    user: process.env.DB_USER || 'smart_accident_user',
    password: process.env.DB_PASSWORD || 'smart_accident_pass',
    ssl: process.env.DB_SSL === 'true',
    pool: {
      min: 2,
      max: 10,
      acquireTimeoutMillis: 30000,
      idleTimeoutMillis: 30000,
    },
  },

  // Redis configuration
  redis: {
    url: process.env.REDIS_URL,
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD || null,
    db: 0,
    retryDelayOnFailover: 100,
    maxRetriesPerRequest: 3,
  },

  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    algorithm: 'HS256',
  },

  // Twilio SMS configuration
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    phoneNumber: process.env.TWILIO_PHONE_NUMBER,
  },

  // Firebase configuration
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    clientId: process.env.FIREBASE_CLIENT_ID,
    authUri: process.env.FIREBASE_AUTH_URI,
    tokenUri: process.env.FIREBASE_TOKEN_URI,
    authProviderCertUrl: process.env.FIREBASE_AUTH_PROVIDER_CERT_URL,
    clientCertUrl: process.env.FIREBASE_CLIENT_CERT_URL,
  },

  // Google Maps configuration
  googleMaps: {
    apiKey: process.env.GOOGLE_MAPS_API_KEY,
  },

  // Email configuration
  email: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASS,
  },

  // Logging configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || 'logs/app.log',
    maxSize: process.env.LOG_MAX_SIZE || '20m',
    maxFiles: process.env.LOG_MAX_FILES || '14d',
  },

  // Rate limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000, // 15 minutes
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 100,
  },

  // CORS configuration
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173', 'http://localhost:3000'],
    credentials: process.env.CORS_CREDENTIALS === 'true',
  },

  // Security configuration
  security: {
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS, 10) || 12,
    sessionSecret: process.env.SESSION_SECRET || 'your-session-secret-key',
  },

  // Emergency response configuration
  emergency: {
    responseRadiusKm: parseFloat(process.env.EMERGENCY_RESPONSE_RADIUS_KM) || 3,
    maxNearbyHelpers: parseInt(process.env.MAX_NEARBY_HELPERS, 10) || 10,
    alertTimeoutMinutes: parseInt(process.env.ALERT_TIMEOUT_MINUTES, 10) || 60,
    retryAttempts: parseInt(process.env.RETRY_ATTEMPTS, 10) || 3,
    retryDelayMs: parseInt(process.env.RETRY_DELAY_MS, 10) || 5000,
  },

  // Monitoring configuration
  monitoring: {
    enableMetrics: process.env.ENABLE_METRICS === 'true',
    metricsPort: parseInt(process.env.METRICS_PORT, 10) || 9090,
  },

  // Feature flags
  features: {
    enableAnalytics: process.env.ENABLE_ANALYTICS === 'true',
    enableErrorReporting: process.env.ENABLE_ERROR_REPORTING === 'true',
    enablePerformanceMonitoring: process.env.ENABLE_PERFORMANCE_MONITORING === 'true',
  },

  // API configuration
  api: {
    version: 'v1',
    prefix: '/api',
    timeout: 30000, // 30 seconds
    maxPayloadSize: '10mb',
  },

  // Notification configuration
  notifications: {
    maxRetries: 3,
    retryDelay: 2000, // 2 seconds
    batchSize: 100,
    queueTimeout: 300000, // 5 minutes
  },

  // Location configuration
  location: {
    accuracyThresholdMeters: 10,
    cacheTimeoutMs: 300000, // 5 minutes
    maxLocationAge: 600000, // 10 minutes
  },

  // Validation rules
  validation: {
    minEmergencyContacts: 2,
    maxEmergencyContacts: 5,
    phoneNumberMinLength: 10,
    phoneNumberMaxLength: 15,
    maxAlertQueueSize: 1000,
  },
};

// Validate required configuration
const requiredConfig = [
  'JWT_SECRET',
  'DATABASE_URL',
];

const missingConfig = requiredConfig.filter(key => !process.env[key]);

if (missingConfig.length > 0 && !config.isTest) {
  console.error('Missing required environment variables:', missingConfig);
  process.exit(1);
}

module.exports = config;