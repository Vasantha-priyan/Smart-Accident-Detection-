/**
 * Data validation schemas using Joi
 * Provides validation for all data models and API inputs
 */

const Joi = require('joi');
const {
  BloodGroup,
  SensorType,
  AlertStatus,
  CommunicationLayer,
  CommunicationStatus,
  NotificationType,
  LocationPermission,
  ResponseActionType,
  UserRole,
} = require('./types');

/**
 * GPS Coordinate validation schema
 */
const gpsCoordinateSchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).required()
    .messages({
      'number.min': 'Latitude must be between -90 and 90 degrees',
      'number.max': 'Latitude must be between -90 and 90 degrees',
    }),
  longitude: Joi.number().min(-180).max(180).required()
    .messages({
      'number.min': 'Longitude must be between -180 and 180 degrees',
      'number.max': 'Longitude must be between -180 and 180 degrees',
    }),
  accuracy: Joi.number().min(0).required()
    .messages({
      'number.min': 'Accuracy must be a positive number',
    }),
  timestamp: Joi.date().required(),
  altitude: Joi.number().optional(),
  speed: Joi.number().min(0).optional(),
  bearing: Joi.number().min(0).max(360).optional(),
});

/**
 * Emergency Contact validation schema
 */
const emergencyContactSchema = Joi.object({
  id: Joi.string().uuid().optional(),
  name: Joi.string().trim().min(2).max(100).required()
    .messages({
      'string.min': 'Contact name must be at least 2 characters long',
      'string.max': 'Contact name cannot exceed 100 characters',
    }),
  phoneNumber: Joi.string().pattern(/^\+?[1-9]\d{9,14}$/).required()
    .messages({
      'string.pattern.base': 'Phone number must be a valid international format',
    }),
  relationship: Joi.string().trim().min(2).max(50).required()
    .messages({
      'string.min': 'Relationship must be at least 2 characters long',
      'string.max': 'Relationship cannot exceed 50 characters',
    }),
  priority: Joi.number().integer().min(1).max(10).required()
    .messages({
      'number.min': 'Priority must be between 1 and 10',
      'number.max': 'Priority must be