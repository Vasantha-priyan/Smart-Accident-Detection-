const express = require('express');
const { notFoundHandler } = require('../middleware/errorHandler');

const router = express.Router();

/**
 * API Routes
 * Main router that combines all API endpoints
 */

// Health check route (already handled in server.js, but keeping for consistency)
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  });
});

// API version info
router.get('/', (req, res) => {
  res.json({
    name: 'Smart Accident Detection API',
    version: 'v1',
    description: 'Backend API for Smart Accident Detection and Emergency Response System',
    documentation: '/api-docs',
    endpoints: {
      auth: '/api/auth',
      alerts: '/api/alerts',
      users: '/api/users',
      contacts: '/api/contacts',
      notifications: '/api/notifications',
      dashboard: '/api/dashboard',
      helpers: '/api/helpers',
    },
    timestamp: new Date().toISOString(),
  });
});

// Placeholder routes (will be implemented in subsequent tasks)
router.use('/auth', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Authentication endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/alerts', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Alert endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/users', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'User endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/contacts', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Contact endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/notifications', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Notification endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/dashboard', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Dashboard endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

router.use('/helpers', (req, res) => {
  res.status(501).json({
    success: false,
    error: 'Helper endpoints not yet implemented',
    code: 'NOT_IMPLEMENTED',
    message: 'This endpoint will be available in the next implementation phase',
  });
});

// Handle 404 for API routes
router.use('*', notFoundHandler);

module.exports = router;