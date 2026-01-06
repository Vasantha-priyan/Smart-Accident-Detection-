/**
 * TypeScript type definitions for Smart Accident Detection Dashboard
 */

// User and Authentication Types
export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  bloodGroup?: BloodGroup
  phoneNumber?: string
  emergencyContacts: EmergencyContact[]
  deviceId?: string
  registrationDate: string
  isActive: boolean
  locationPermissions: LocationPermission
  lastLoginAt?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardUser {
  id: string
  name: string
  email: string
  role: UserRole
  department?: string
  permissions: Permission[]
  isActive: boolean
  lastLoginAt?: string
  createdAt: string
  updatedAt: string
}

export type UserRole = 'admin' | 'emergency_responder' | 'hospital_staff' | 'dispatcher' | 'user'

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'

export type LocationPermission = 'granted' | 'denied' | 'pending'

export interface Permission {
  id: string
  name: string
  description: string
  resource: string
  action: string
}

// Emergency Contact Types
export interface EmergencyContact {
  id: string
  name: string
  phoneNumber: string
  relationship: string
  priority: number
  notificationPreferences: NotificationPreference[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface NotificationPreference {
  id: string
  type: NotificationType
  enabled: boolean
  settings?: Record<string, any>
}

export type NotificationType = 'sms' | 'push' | 'email' | 'call'

// Accident Alert Types
export interface AccidentAlert {
  id: string
  userId: string
  user?: User
  timestamp: string
  location: GPSCoordinate
  address?: string
  sensorData: SensorReading[]
  confidence: number
  status: AlertStatus
  severity: AlertSeverity
  communicationLayers: CommunicationAttempt[]
  responseActions: ResponseAction[]
  nearbyHelpers: NearbyHelper[]
  estimatedImpactForce?: number
  vehicleSpeed?: number
  weatherConditions?: WeatherCondition
  roadConditions?: string
  createdAt: string
  updatedAt: string
}

export type AlertStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'cancelled' 
  | 'responding' 
  | 'resolved' 
  | 'false_positive'

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'

// Location and GPS Types
export interface GPSCoordinate {
  latitude: number
  longitude: number
  accuracy?: number
  altitude?: number
  heading?: number
  speed?: number
  timestamp: string
}

export interface LocationData {
  coordinates: GPSCoordinate
  address?: string
  city?: string
  state?: string
  country?: string
  postalCode?: string
  googleMapsLink?: string
}

// Sensor Data Types
export interface SensorReading {
  id: string
  sensorType: SensorType
  timestamp: string
  values: number[]
  accuracy: number
  calibrationData?: CalibrationData
}

export type SensorType = 'accelerometer' | 'gyroscope' | 'gps' | 'magnetometer' | 'barometer'

export interface CalibrationData {
  offset: number[]
  scale: number[]
  lastCalibrated: string
}

// Communication Types
export interface CommunicationAttempt {
  id: string
  layer: CommunicationLayer
  type: CommunicationType
  recipient: string
  status: CommunicationStatus
  message?: string
  sentAt: string
  deliveredAt?: string
  failureReason?: string
  retryCount: number
  metadata?: Record<string, any>
}

export type CommunicationLayer = 'internet' | 'sms' | 'offline_queue'

export type CommunicationType = 'api_call' | 'sms' | 'push_notification' | 'email'

export type CommunicationStatus = 'pending' | 'sent' | 'delivered' | 'failed' | 'cancelled'

// Response Action Types
export interface ResponseAction {
  id: string
  alertId: string
  type: ResponseActionType
  performedBy: string
  performedByUser?: DashboardUser
  timestamp: string
  details?: string
  location?: GPSCoordinate
  status: ResponseActionStatus
  estimatedArrivalTime?: string
  actualArrivalTime?: string
  metadata?: Record<string, any>
}

export type ResponseActionType = 
  | 'emergency_services_dispatched'
  | 'ambulance_dispatched'
  | 'police_dispatched'
  | 'fire_department_dispatched'
  | 'nearby_helper_responded'
  | 'family_notified'
  | 'hospital_alerted'
  | 'tow_service_called'

export type ResponseActionStatus = 'initiated' | 'in_progress' | 'completed' | 'cancelled'

// Nearby Helper Types
export interface NearbyHelper {
  id: string
  userId: string
  user?: User
  alertId: string
  distanceKm: number
  responseStatus: HelperResponseStatus
  notifiedAt: string
  respondedAt?: string
  arrivedAt?: string
  location?: GPSCoordinate
  capabilities?: HelperCapability[]
  rating?: number
}

export type HelperResponseStatus = 
  | 'notified' 
  | 'accepted' 
  | 'declined' 
  | 'en_route' 
  | 'arrived' 
  | 'completed'

export interface HelperCapability {
  type: string
  level: 'basic' | 'intermediate' | 'advanced'
  certified: boolean
  expirationDate?: string
}

// Weather and Environmental Types
export interface WeatherCondition {
  temperature: number
  humidity: number
  visibility: number
  windSpeed: number
  windDirection: number
  precipitation: number
  conditions: string
  timestamp: string
}

// Dashboard and Analytics Types
export interface DashboardStats {
  totalAlerts: number
  activeAlerts: number
  resolvedAlerts: number
  falsePositives: number
  averageResponseTime: number
  alertsByHour: AlertsByTimeData[]
  alertsBySeverity: AlertsBySeverityData[]
  responseTimesByType: ResponseTimeData[]
  geographicDistribution: GeographicData[]
  lastUpdated: string
}

export interface AlertsByTimeData {
  hour: number
  count: number
  severity: AlertSeverity
}

export interface AlertsBySeverityData {
  severity: AlertSeverity
  count: number
  percentage: number
}

export interface ResponseTimeData {
  type: ResponseActionType
  averageTime: number
  count: number
}

export interface GeographicData {
  region: string
  count: number
  coordinates: GPSCoordinate
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  timestamp: string
  requestId?: string
}

export interface PaginatedResponse<T = any> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Form and UI Types
export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface AlertFilters {
  status?: AlertStatus[]
  severity?: AlertSeverity[]
  dateRange?: {
    start: string
    end: string
  }
  location?: {
    center: GPSCoordinate
    radiusKm: number
  }
  userId?: string
  searchQuery?: string
}

export interface UserFilters {
  role?: UserRole[]
  isActive?: boolean
  registrationDateRange?: {
    start: string
    end: string
  }
  searchQuery?: string
}

// Socket.IO Event Types
export interface SocketEvents {
  // Client to server events
  join_room: (room: string) => void
  leave_room: (room: string) => void
  
  // Server to client events
  alert_created: (alert: AccidentAlert) => void
  alert_updated: (alert: AccidentAlert) => void
  alert_status_changed: (data: { alertId: string; status: AlertStatus }) => void
  response_action_added: (action: ResponseAction) => void
  nearby_helper_responded: (helper: NearbyHelper) => void
  dashboard_stats_updated: (stats: DashboardStats) => void
  user_location_updated: (data: { userId: string; location: GPSCoordinate }) => void
}

// Error Types
export interface AppError {
  code: string
  message: string
  details?: Record<string, any>
  timestamp: string
  requestId?: string
}

// Theme and UI Types
export type ThemeMode = 'light' | 'dark' | 'system'

export interface UIPreferences {
  theme: ThemeMode
  sidebarCollapsed: boolean
  notificationsEnabled: boolean
  soundEnabled: boolean
  autoRefresh: boolean
  refreshInterval: number
  mapStyle: 'roadmap' | 'satellite' | 'hybrid' | 'terrain'
  defaultZoom: number
}

// Configuration Types
export interface AppConfig {
  apiUrl: string
  socketUrl: string
  googleMapsApiKey: string
  features: {
    analytics: boolean
    errorReporting: boolean
    performanceMonitoring: boolean
  }
  limits: {
    maxAlerts: number
    maxUsers: number
    maxFileSize: number
  }
  intervals: {
    alertRefresh: number
    statusRefresh: number
    heartbeat: number
  }
}