package com.smartaccident.detection.utils

/**
 * Application-wide constants for Smart Accident Detection system
 */
object Constants {
    
    // Notification Channels
    const val NOTIFICATION_CHANNEL_EMERGENCY = "emergency_alerts"
    const val NOTIFICATION_CHANNEL_HELPER = "helper_alerts"
    const val NOTIFICATION_CHANNEL_STATUS = "system_status"
    const val NOTIFICATION_CHANNEL_GENERAL = "general_notifications"
    
    // Notification IDs
    const val NOTIFICATION_ID_EMERGENCY = 1001
    const val NOTIFICATION_ID_HELPER = 1002
    const val NOTIFICATION_ID_SERVICE = 1003
    const val NOTIFICATION_ID_GENERAL = 1004
    
    // Sensor Configuration
    const val SENSOR_SAMPLING_PERIOD_US = 20000 // 50Hz sampling rate
    const val SENSOR_BATCH_LATENCY_US = 0 // No batching for real-time detection
    
    // Accident Detection Thresholds
    const val ACCELERATION_THRESHOLD_G = 4.0f // 4G acceleration spike
    const val GYROSCOPE_THRESHOLD_RAD_S = 10.0f // 10 rad/s rotation
    const val SPEED_DROP_THRESHOLD_MS = 15.0f // 15 m/s speed drop
    const val DETECTION_TIME_WINDOW_MS = 5000L // 5-second analysis window
    const val ACCIDENT_CONFIDENCE_THRESHOLD = 0.8f // 80% confidence required
    
    // Alert Configuration
    const val ALERT_COUNTDOWN_SECONDS = 10
    const val ALERT_RETRY_ATTEMPTS = 3
    const val ALERT_RETRY_DELAY_MS = 5000L
    const val ALERT_TIMEOUT_MS = 60000L // 1 minute timeout
    
    // Location Configuration
    const val LOCATION_UPDATE_INTERVAL_MS = 5000L // 5 seconds
    const val LOCATION_FASTEST_INTERVAL_MS = 2000L // 2 seconds
    const val LOCATION_ACCURACY_THRESHOLD_M = 10.0f // 10 meters
    const val LOCATION_CACHE_DURATION_MS = 300000L // 5 minutes
    
    // Communication Layers
    const val COMMUNICATION_LAYER_INTERNET = 1
    const val COMMUNICATION_LAYER_SMS = 2
    const val COMMUNICATION_LAYER_OFFLINE = 3
    
    // Network Configuration
    const val NETWORK_TIMEOUT_MS = 30000L // 30 seconds
    const val NETWORK_RETRY_DELAY_MS = 2000L // 2 seconds
    const val MAX_QUEUE_SIZE = 100 // Maximum offline alerts to queue
    
    // Database Configuration
    const val DATABASE_NAME = "smart_accident_db"
    const val DATABASE_VERSION = 1
    const val DATABASE_PASSPHRASE = "smart_accident_secure_key_2024"
    
    // Shared Preferences
    const val PREFS_NAME = "smart_accident_prefs"
    const val PREFS_USER_PROFILE = "user_profile"
    const val PREFS_EMERGENCY_CONTACTS = "emergency_contacts"
    const val PREFS_SETTINGS = "app_settings"
    const val PREFS_SENSOR_CALIBRATION = "sensor_calibration"
    
    // WorkManager Tags
    const val WORK_TAG_SENSOR_MONITORING = "sensor_monitoring"
    const val WORK_TAG_ALERT_PROCESSING = "alert_processing"
    const val WORK_TAG_DATA_SYNC = "data_sync"
    const val WORK_TAG_CLEANUP = "data_cleanup"
    
    // Intent Actions
    const val ACTION_EMERGENCY_ALERT = "com.smartaccident.detection.EMERGENCY_ALERT"
    const val ACTION_CANCEL_ALERT = "com.smartaccident.detection.CANCEL_ALERT"
    const val ACTION_HELPER_RESPONSE = "com.smartaccident.detection.HELPER_RESPONSE"
    const val ACTION_START_MONITORING = "com.smartaccident.detection.START_MONITORING"
    const val ACTION_STOP_MONITORING = "com.smartaccident.detection.STOP_MONITORING"
    
    // Intent Extras
    const val EXTRA_ALERT_ID = "alert_id"
    const val EXTRA_ACCIDENT_DATA = "accident_data"
    const val EXTRA_LOCATION_DATA = "location_data"
    const val EXTRA_SENSOR_DATA = "sensor_data"
    const val EXTRA_USER_DATA = "user_data"
    
    // API Endpoints
    const val API_BASE_URL = "https://api.smartaccident.com/v1/"
    const val API_ENDPOINT_ALERTS = "alerts"
    const val API_ENDPOINT_USERS = "users"
    const val API_ENDPOINT_CONTACTS = "contacts"
    const val API_ENDPOINT_LOCATIONS = "locations"
    const val API_ENDPOINT_NOTIFICATIONS = "notifications"
    
    // SMS Configuration
    const val SMS_EMERGENCY_PREFIX = "EMERGENCY ALERT"
    const val SMS_MAX_LENGTH = 160
    
    // QR Code Configuration
    const val QR_CODE_SIZE = 512
    const val QR_CODE_ERROR_CORRECTION = "M"
    
    // Battery Optimization
    const val BATTERY_LEVEL_LOW_THRESHOLD = 15 // 15% battery
    const val BATTERY_LEVEL_CRITICAL_THRESHOLD = 5 // 5% battery
    
    // Performance Monitoring
    const val PERFORMANCE_SAMPLE_RATE = 0.1f // 10% sampling
    const val MAX_LOG_FILE_SIZE_MB = 10
    const val LOG_RETENTION_DAYS = 7
    
    // Demo Mode
    const val DEMO_MODE_ENABLED = "demo_mode_enabled"
    const val DEMO_ACCIDENT_DELAY_MS = 3000L // 3 seconds
    const val DEMO_GPS_COORDINATES = arrayOf(37.7749, -122.4194) // San Francisco
    
    // Validation Rules
    const val MIN_EMERGENCY_CONTACTS = 2
    const val MAX_EMERGENCY_CONTACTS = 5
    const val PHONE_NUMBER_MIN_LENGTH = 10
    const val PHONE_NUMBER_MAX_LENGTH = 15
    
    // Blood Group Options
    val BLOOD_GROUPS = arrayOf("A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-")
    
    // Relationship Options
    val RELATIONSHIP_OPTIONS = arrayOf(
        "Spouse", "Parent", "Child", "Sibling", "Friend", 
        "Colleague", "Doctor", "Emergency Contact", "Other"
    )
    
    // Error Codes
    const val ERROR_SENSOR_UNAVAILABLE = 1001
    const val ERROR_LOCATION_UNAVAILABLE = 1002
    const val ERROR_NETWORK_UNAVAILABLE = 1003
    const val ERROR_SMS_FAILED = 1004
    const val ERROR_DATABASE_ERROR = 1005
    const val ERROR_PERMISSION_DENIED = 1006
    const val ERROR_INVALID_DATA = 1007
    const val ERROR_SERVICE_UNAVAILABLE = 1008
}