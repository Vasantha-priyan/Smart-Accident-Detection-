const { Pool } = require('pg');
const config = require('./config');
const logger = require('../utils/logger');

let pool = null;

/**
 * Database connection configuration and management
 */
const connectDatabase = async () => {
  try {
    // Create connection pool
    pool = new Pool({
      connectionString: config.database.url,
      host: config.database.host,
      port: config.database.port,
      database: config.database.name,
      user: config.database.user,
      password: config.database.password,
      ssl: config.database.ssl ? { rejectUnauthorized: false } : false,
      ...config.database.pool,
    });

    // Test connection
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();

    logger.info('Database connected successfully');
    
    // Create tables if they don't exist (for development)
    if (config.isDevelopment) {
      await createTables();
    }

    return pool;
  } catch (error) {
    logger.error('Database connection failed:', error);
    
    // For development, continue without database if it's not available
    if (config.isDevelopment) {
      logger.warn('Continuing without database in development mode');
      return null;
    }
    
    throw error;
  }
};

/**
 * Create database tables for development
 */
const createTables = async () => {
  if (!pool) {
    logger.warn('Database not available, skipping table creation');
    return;
  }

  try {
    const client = await pool.connect();
    
    // Users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone_number VARCHAR(20),
        blood_group VARCHAR(5),
        device_id VARCHAR(255),
        registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        is_active BOOLEAN DEFAULT true,
        location_permissions VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Emergency contacts table
    await client.query(`
      CREATE TABLE IF NOT EXISTS emergency_contacts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        phone_number VARCHAR(20) NOT NULL,
        relationship VARCHAR(100),
        priority INTEGER DEFAULT 1,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Accident alerts table
    await client.query(`
      CREATE TABLE IF NOT EXISTS accident_alerts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        timestamp TIMESTAMP NOT NULL,
        latitude DECIMAL(10, 8) NOT NULL,
        longitude DECIMAL(11, 8) NOT NULL,
        accuracy DECIMAL(8, 2),
        confidence DECIMAL(3, 2) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        severity VARCHAR(20) DEFAULT 'medium',
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Sensor readings table
    await client.query(`
      CREATE TABLE IF NOT EXISTS sensor_readings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        alert_id UUID REFERENCES accident_alerts(id) ON DELETE CASCADE,
        sensor_type VARCHAR(50) NOT NULL,
        timestamp TIMESTAMP NOT NULL,
        values JSONB NOT NULL,
        accuracy DECIMAL(8, 4),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Dashboard users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS dashboard_users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'emergency_responder',
        department VARCHAR(100),
        is_active BOOLEAN DEFAULT true,
        last_login_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Notification logs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS notification_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        alert_id UUID REFERENCES accident_alerts(id) ON DELETE CASCADE,
        recipient VARCHAR(255) NOT NULL,
        type VARCHAR(50) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        message TEXT,
        sent_at TIMESTAMP,
        delivered_at TIMESTAMP,
        failure_reason TEXT,
        retry_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Response actions table
    await client.query(`
      CREATE TABLE IF NOT EXISTS response_actions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        alert_id UUID REFERENCES accident_alerts(id) ON DELETE CASCADE,
        type VARCHAR(100) NOT NULL,
        performed_by UUID REFERENCES dashboard_users(id),
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        details TEXT,
        status VARCHAR(20) DEFAULT 'initiated',
        estimated_arrival_time TIMESTAMP,
        actual_arrival_time TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes for better performance
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_accident_alerts_user_id ON accident_alerts(user_id);
      CREATE INDEX IF NOT EXISTS idx_accident_alerts_timestamp ON accident_alerts(timestamp);
      CREATE INDEX IF NOT EXISTS idx_accident_alerts_status ON accident_alerts(status);
      CREATE INDEX IF NOT EXISTS idx_emergency_contacts_user_id ON emergency_contacts(user_id);
      CREATE INDEX IF NOT EXISTS idx_sensor_readings_alert_id ON sensor_readings(alert_id);
      CREATE INDEX IF NOT EXISTS idx_notification_logs_alert_id ON notification_logs(alert_id);
      CREATE INDEX IF NOT EXISTS idx_response_actions_alert_id ON response_actions(alert_id);
    `);

    client.release();
    logger.info('Database tables created successfully');
  } catch (error) {
    logger.error('Failed to create database tables:', error);
    throw error;
  }
};

/**
 * Get database connection pool
 */
const getPool = () => {
  if (!pool) {
    throw new Error('Database not connected. Call connectDatabase() first.');
  }
  return pool;
};

/**
 * Execute a database query
 */
const query = async (text, params) => {
  if (!pool) {
    throw new Error('Database not connected');
  }
  
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result;
  } finally {
    client.release();
  }
};

/**
 * Close database connection
 */
const closeDatabase = async () => {
  if (pool) {
    await pool.end();
    pool = null;
    logger.info('Database connection closed');
  }
};

module.exports = {
  connectDatabase,
  closeDatabase,
  getPool,
  query,
};