/**
 * Data model interfaces and structures
 * Defines the structure of all data models used in the system
 */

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
 * GPS Coordinate structure
 * @typedef {Object} GPSCoordinate
 * @property {number} latitude - Latitude in decimal degrees
 * @property {number} longitude - Longitude in decimal degrees
 * @property {number} accuracy - Accuracy in meters
 * @property {Date} timestamp - When the coordinate was captured
 * @property {number} [altitude] - Altitude in meters (optional)
 * @property {number} [speed] - Speed in m/s (optional)
 * @property {number} [bearing] - Bearing in degrees (optional)
 */

/**
 * Emergency Contact structure
 * @typedef {Object} EmergencyContact
 * @property {string} id - Unique identifier
 * @property {string} name - Contact's full name
 * @property {string} phoneNumber - Contact's phone number
 * @property {string} relationship - Relationship to user (e.g., "spouse", "parent")
 * @property {number} priority - Priority order (1 = highest priority)
 * @property {NotificationType[]} notificationPreferences - Preferred notification methods
 * @property {boolean} isActive - Whether this contact is active
 * @property {Date} createdAt - When the contact was added
 * @property {Date} updatedAt - When the contact was last updated
 */

/**
 * Notification Preference structure
 * @typedef {Object} NotificationPreference
 * @property {NotificationType} type - Type of notification
 * @property {boolean} enabled - Whether this notification type is enabled
 * @property {Object} [settings] - Additional settings for the notification type
 */

/**
 * User structure
 * @typedef {Object} User
 * @property {string} id - Unique identifier
 * @property {string} name - User's full name
 * @property {BloodGroup} bloodGroup - User's blood group
 * @property {string} phoneNumber - User's phone number
 * @property {EmergencyContact[]} emergencyContacts - List of emergency contacts
 * @property {string} deviceId - Unique device identifier
 * @property {Date} registrationDate - When the user registered
 * @property {boolean} isActive - Whether the user account is active
 * @property {LocationPermission} locationPermissions - Location access permissions
 * @property {UserRole} [role] - User role for dashboard access (optional)
 * @property {Object} [preferences] - User preferences and settings
 * @property {Date} [lastLoginAt] - Last login timestamp
 * @property {GPSCoordinate} [lastKnownLocation] - Last known location
 * @property {Date} createdAt - When the user was created
 * @property {Date} updatedAt - When the user was last updated
 */

/**
 * Sensor Reading structure
 * @typedef {Object} SensorReading
 * @property {string} id - Unique identifier
 * @property {SensorType} sensorType - Type of sensor
 * @property {Date} timestamp - When the reading was taken
 * @property {number[]} values - Array of sensor values (x, y, z for accelerometer/gyroscope)
 * @property {number} accuracy - Accuracy/confidence of the reading
 * @property {string} [deviceId] - Device that generated the reading
 * @property {Object} [metadata] - Additional sensor metadata
 */

/**
 * Communication Attempt structure
 * @typedef {Object} CommunicationAttempt
 * @property {string} id - Unique identifier
 * @property {CommunicationLayer} layer - Communication layer used
 * @property {CommunicationStatus} status - Status of the attempt
 * @property {Date} attemptedAt - When the attempt was made
 * @property {Date} [completedAt] - When the attempt completed
 * @property {string} [errorMessage] - Error message if failed
 * @property {Object} [metadata] - Additional attempt metadata
 * @property {number} retryCount - Number of retry attempts
 */

/**
 * Response Action structure
 * @typedef {Object} ResponseAction
 * @property {string} id - Unique identifier
 * @property {ResponseActionType} type - Type of response action
 * @property {Date} timestamp - When the action occurred
 * @property {string} [actorId] - ID of the person/system that performed the action
 * @property {Object} details - Action-specific details
 * @property {CommunicationStatus} status - Status of the action
 * @property {string} [notes] - Additional notes about the action
 */

/**
 * Accident Alert structure
 * @typedef {Object} AccidentAlert
 * @property {string} id - Unique identifier
 * @property {string} userId - ID of the user involved in the accident
 * @property {Date} timestamp - When the accident was detected
 * @property {GPSCoordinate} location - Location where the accident occurred
 * @property {SensorReading[]} sensorData - Sensor readings that triggered the detection
 * @property {number} confidence - Confidence score of the accident detection (0-1)
 * @property {AlertStatus} status - Current status of the alert
 * @property {CommunicationAttempt[]} communicationLayers - Communication attempts made
 * @property {ResponseAction[]} responseActions - Actions taken in response to the alert
 * @property {string} [googleMapsLink] - Generated Google Maps link for navigation
 * @property {Date} [cancelledAt] - When the alert was cancelled (if applicable)
 * @property {string} [cancellationReason] - Reason for cancellation
 * @property {Date} [resolvedAt] - When the alert was resolved
 * @property {Object} [metadata] - Additional alert metadata
 * @property {Date} createdAt - When the alert was created
 * @property {Date} updatedAt - When the alert was last updated
 */

/**
 * Nearby Helper structure
 * @typedef {Object} NearbyHelper
 * @property {string} id - Unique identifier
 * @property {string} userId - ID of the helper user
 * @property {string} alertId - ID of the accident alert
 * @property {number} distanceKm - Distance from accident location in kilometers
 * @property {Date} notifiedAt - When the helper was notified
 * @property {Date} [respondedAt] - When the helper responded
 * @property {string} [response] - Helper's response ("accepted", "declined", "unavailable")
 * @property {GPSCoordinate} [currentLocation] - Helper's current location
 * @property {Date} [arrivedAt] - When the helper arrived at the scene
 * @property {string} [notes] - Helper's notes or updates
 */

/**
 * Dashboard User structure (for emergency responders)
 * @typedef {Object} DashboardUser
 * @property {string} id - Unique identifier
 * @property {string} username - Login username
 * @property {string} email - Email address
 * @property {string} name - Full name
 * @property {UserRole} role - User role
 * @property {string} organization - Organization/department
 * @property {boolean} isActive - Whether the account is active
 * @property {Date} lastLoginAt - Last login timestamp
 * @property {string[]} permissions - List of permissions
 * @property {Date} createdAt - When the account was created
 * @property {Date} updatedAt - When the account was last updated
 */

/**
 * Alert Queue Item structure (for store-and-forward)
 * @typedef {Object} AlertQueueItem
 * @property {string} id - Unique identifier
 * @property {string} alertId - ID of the accident alert
 * @property {Object} payload - Alert data to be sent
 * @property {CommunicationLayer} targetLayer - Target communication layer
 * @property {number} priority - Priority level (1 = highest)
 * @property {number} retryCount - Number of retry attempts
 * @property {Date} nextRetryAt - When to attempt next retry
 * @property {Date} createdAt - When the item was queued
 * @property {Date} [processedAt] - When the item was successfully processed
 * @property {string} [errorMessage] - Last error message
 */

module.exports = {
  // Export type definitions for JSDoc
  GPSCoordinate: {},
  EmergencyContact: {},
  NotificationPreference: {},
  User: {},
  SensorReading: {},
  CommunicationAttempt: {},
  ResponseAction: {},
  AccidentAlert: {},
  NearbyHelper: {},
  DashboardUser: {},
  AlertQueueItem: {},
};