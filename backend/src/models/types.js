/**
 * Data model type definitions and enums
 * Defines all the enums and constants used across the data models
 */

/**
 * Blood group enumeration
 */
const BloodGroup = {
  A_POSITIVE: 'A+',
  A_NEGATIVE: 'A-',
  B_POSITIVE: 'B+',
  B_NEGATIVE: 'B-',
  AB_POSITIVE: 'AB+',
  AB_NEGATIVE: 'AB-',
  O_POSITIVE: 'O+',
  O_NEGATIVE: 'O-',
};

/**
 * Sensor type enumeration
 */
const SensorType = {
  ACCELEROMETER: 'accelerometer',
  GYROSCOPE: 'gyroscope',
  GPS: 'gps',
  MAGNETOMETER: 'magnetometer',
  LINEAR_ACCELERATION: 'linear_acceleration',
};

/**
 * Alert status enumeration
 */
const AlertStatus = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  RESPONDED: 'responded',
  RESOLVED: 'resolved',
  EXPIRED: 'expired',
};

/**
 * Communication layer enumeration
 */
const CommunicationLayer = {
  INTERNET_API: 'internet_api',
  SMS: 'sms',
  STORE_AND_FORWARD: 'store_and_forward',
};

/**
 * Communication attempt status enumeration
 */
const CommunicationStatus = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  RETRYING: 'retrying',
};

/**
 * Notification type enumeration
 */
const NotificationType = {
  PUSH: 'push',
  SMS: 'sms',
  EMAIL: 'email',
};

/**
 * Location permission enumeration
 */
const LocationPermission = {
  GRANTED: 'granted',
  DENIED: 'denied',
  RESTRICTED: 'restricted',
  UNKNOWN: 'unknown',
};

/**
 * Response action type enumeration
 */
const ResponseActionType = {
  EMERGENCY_CONTACT_NOTIFIED: 'emergency_contact_notified',
  NEARBY_HELPER_NOTIFIED: 'nearby_helper_notified',
  DASHBOARD_ALERT_CREATED: 'dashboard_alert_created',
  SMS_SENT: 'sms_sent',
  PUSH_NOTIFICATION_SENT: 'push_notification_sent',
  HELPER_RESPONDED: 'helper_responded',
  EMERGENCY_SERVICES_CONTACTED: 'emergency_services_contacted',
};

/**
 * User role enumeration for dashboard access
 */
const UserRole = {
  EMERGENCY_RESPONDER: 'emergency_responder',
  HOSPITAL_STAFF: 'hospital_staff',
  ADMIN: 'admin',
  REGULAR_USER: 'regular_user',
};

module.exports = {
  BloodGroup,
  SensorType,
  AlertStatus,
  CommunicationLayer,
  CommunicationStatus,
  NotificationType,
  LocationPermission,
  ResponseActionType,
  UserRole,
};