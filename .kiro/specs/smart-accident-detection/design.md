# Design Document

## Overview

The Smart Accident Detection and Emergency Response System is architected as a distributed, fault-tolerant system with three primary components: an Android mobile application for sensor monitoring and accident detection, a scalable backend server for alert processing and coordination, and a responsive web dashboard for emergency response management. The system employs a multi-layered communication strategy to ensure reliable alert delivery across varying connectivity scenarios, from full internet access to complete network isolation.

The architecture prioritizes reliability and real-time performance, implementing store-and-forward mechanisms, automatic failover between communication channels, and comprehensive logging to ensure no accident alerts are lost. The system is designed to operate effectively in both urban environments with full connectivity and rural areas with limited network infrastructure.

## Architecture

### System Architecture Overview

```mermaid
graph TB
    subgraph "Mobile Device"
        MA[Mobile App]
        SD[Sensor Data]
        ADE[Accident Detection Engine]
        LQ[Local Queue]
    end
    
    subgraph "Communication Layers"
        L1[Layer 1: Internet API]
        L2[Layer 2: SMS Gateway]
        L3[Layer 3: Store & Forward]
    end
    
    subgraph "Backend Infrastructure"
        API[REST API Server]
        DB[(Database)]
        NS[Notification Service]
        SMS[SMS Service]
    end
    
    subgraph "Emergency Response"
        WD[Web Dashboard]
        EC[Emergency Contacts]
        NH[Nearby Helpers]
    end
    
    SD --> ADE
    ADE --> MA
    MA --> L1
    MA --> L2
    MA --> L3
    L3 --> LQ
    
    L1 --> API
    L2 --> SMS
    API --> DB
    API --> NS
    NS --> EC
    NS --> NH
    API --> WD
```

### Technology Stack

**Mobile Application (Android)**
- **Language**: Kotlin (primary) with Java interoperability
- **Architecture**: MVVM with Repository pattern
- **Sensor Management**: Android Sensor Framework
- **Local Storage**: Room Database with SQLCipher encryption
- **Networking**: Retrofit with OkHttp
- **Background Processing**: WorkManager for reliable background tasks
- **SMS Integration**: SmsManager API
- **Location Services**: Google Play Services Location API

**Backend Server**
- **Runtime**: Node.js with Express.js framework
- **Database**: PostgreSQL for structured data, Redis for caching
- **Authentication**: JWT with role-based access control
- **Real-time Communication**: Socket.IO for dashboard updates
- **SMS Gateway**: Twilio API integration
- **Push Notifications**: Firebase Cloud Messaging (FCM)
- **API Documentation**: OpenAPI/Swagger

**Web Dashboard**
- **Framework**: React.js with TypeScript
- **State Management**: Redux Toolkit
- **UI Components**: Material-UI
- **Mapping**: Google Maps JavaScript API
- **Real-time Updates**: Socket.IO client
- **Build Tool**: Vite

## Components and Interfaces

### Mobile Application Components

**SensorMonitoringService**
- Continuously monitors accelerometer, gyroscope, and GPS sensors
- Implements efficient polling strategies to minimize battery consumption
- Provides sensor data to the Accident Detection Engine
- Manages sensor calibration and noise filtering

**AccidentDetectionEngine**
- Analyzes multi-sensor data using rule-based algorithms
- Implements configurable thresholds for accident detection
- Provides confidence scoring for detected events
- Manages false positive reduction through temporal analysis

**AlertManager**
- Orchestrates the multi-layer communication system
- Manages alert queuing and retry logic
- Handles connectivity state monitoring
- Coordinates between different communication channels

**UserProfileManager**
- Manages user registration and profile data
- Handles secure local storage and cloud synchronization
- Provides emergency information access
- Manages emergency contact relationships

### Backend Server Components

**AccidentAlertAPI**
- RESTful endpoints for receiving and processing accident alerts
- Validates incoming alert data and enriches with metadata
- Triggers notification workflows
- Provides alert status tracking

**NotificationService**
- Manages multi-channel notification delivery (push, SMS, email)
- Implements delivery confirmation and retry logic
- Handles notification preferences and routing
- Provides delivery status reporting

**UserManagementService**
- Handles user authentication and authorization
- Manages user profiles and emergency contact relationships
- Provides role-based access control for dashboard users
- Handles data privacy and consent management

**LocationService**
- Processes and validates GPS coordinates
- Integrates with mapping services for address resolution
- Calculates proximity for nearby helper identification
- Manages location history and accuracy tracking

### Web Dashboard Components

**AlertMonitoringInterface**
- Real-time display of incoming accident alerts
- Interactive mapping with accident locations
- Alert prioritization and filtering capabilities
- Response coordination tools

**UserManagementInterface**
- Emergency responder account management
- Role assignment and permission control
- User activity monitoring and audit logs
- System configuration management

## Data Models

### Core Data Entities

**User**
```typescript
interface User {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  phoneNumber: string;
  emergencyContacts: EmergencyContact[];
  deviceId: string;
  registrationDate: Date;
  isActive: boolean;
  locationPermissions: LocationPermission;
}
```

**AccidentAlert**
```typescript
interface AccidentAlert {
  id: string;
  userId: string;
  timestamp: Date;
  location: GPSCoordinate;
  sensorData: SensorReading[];
  confidence: number;
  status: AlertStatus;
  communicationLayers: CommunicationAttempt[];
  responseActions: ResponseAction[];
}
```

**SensorReading**
```typescript
interface SensorReading {
  sensorType: SensorType;
  timestamp: Date;
  values: number[];
  accuracy: number;
}
```

**EmergencyContact**
```typescript
interface EmergencyContact {
  id: string;
  name: string;
  phoneNumber: string;
  relationship: string;
  priority: number;
  notificationPreferences: NotificationPreference[];
}
```

### Database Schema Design

The system uses PostgreSQL for structured data storage with the following key tables:

- **users**: Core user information and preferences
- **accident_alerts**: Accident event records with full context
- **sensor_readings**: Time-series sensor data for analysis
- **emergency_contacts**: Contact relationships and preferences
- **notification_logs**: Delivery tracking and audit trail
- **nearby_helpers**: Proximity-based helper assignments
- **dashboard_users**: Emergency responder accounts and roles

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the prework analysis, I'll now identify and consolidate the testable properties while eliminating redundancy:

**Property Reflection:**
After reviewing all 45 testable properties from the prework, several can be consolidated:
- Properties 4.1, 4.2, 4.3 can be combined into a comprehensive multi-layer communication property
- Properties 5.1, 5.2, 5.3, 5.4, 5.5 can be consolidated into notification delivery and content properties
- Properties 2.3, 2.4 can be combined into a data synchronization property
- Properties 8.1, 8.3, 8.5 can be consolidated into comprehensive logging property

**Property 1: Multi-sensor accident detection**
*For any* combination of sensor readings, the Accident_Detection_Engine should classify an event as an accident if and only if sudden acceleration spikes, abnormal rotation patterns, and sudden speed drops all occur within a 5-second window
**Validates: Requirements 1.1**

**Property 2: Accident detection cancellation**
*For any* detected accident event, if the cancel button is not pressed within 10 seconds, the system should proceed with emergency alert generation
**Validates: Requirements 1.3**

**Property 3: Sensor noise filtering**
*For any* noisy sensor data that doesn't meet all accident criteria, the Accident_Detection_Engine should not trigger false positive alerts
**Validates: Requirements 1.4**

**Property 4: User registration validation**
*For any* user registration attempt, the system should require and validate name, blood group, and at least two emergency contacts before allowing registration completion
**Validates: Requirements 2.1, 2.2**

**Property 5: Data synchronization consistency**
*For any* user data, when internet connectivity is available, local data should be securely synchronized to the backend server, and when unavailable, data should be encrypted and stored locally
**Validates: Requirements 2.3, 2.4**

**Property 6: Emergency information accessibility**
*For any* user's emergency information, the system should be able to display it via lock-screen QR code or emergency view when needed
**Validates: Requirements 2.5**

**Property 7: Location capture accuracy**
*For any* accident detection, the system should capture GPS coordinates within 10 meters accuracy, or use last known location within 5 minutes if live GPS is unavailable
**Validates: Requirements 3.1, 3.3**

**Property 8: Google Maps link generation**
*For any* valid GPS coordinates, the system should generate a properly formatted Google Maps navigation link
**Validates: Requirements 3.2**

**Property 9: Multi-layer communication fallback**
*For any* accident alert, the system should attempt internet API delivery first, fallback to SMS when only mobile signal is available, and queue for later delivery when no connectivity exists
**Validates: Requirements 4.1, 4.2, 4.3**

**Property 10: Alert queue processing**
*For any* queued alerts, when connectivity is restored, all alerts should be sent automatically in chronological order
**Validates: Requirements 4.4**

**Property 11: SMS content completeness**
*For any* SMS alert, the message should include accident detection confirmation, GPS coordinates, and timestamp
**Validates: Requirements 4.5**

**Property 12: Notification delivery timing**
*For any* accident alert, notifications should be sent to all emergency contacts within 30 seconds and include all required victim information
**Validates: Requirements 5.1, 5.2**

**Property 13: Notification fallback and deduplication**
*For any* failed push notification, the system should automatically fallback to SMS, and prevent duplicate notifications to the same contact across multiple channels
**Validates: Requirements 5.3, 5.5**

**Property 14: Dashboard real-time updates**
*For any* incoming accident alert or status change, the Emergency_Dashboard should display updates in real-time without requiring page refresh
**Validates: Requirements 6.1, 6.4**

**Property 15: Dashboard authentication and content**
*For any* dashboard access attempt, role-based authentication should be required, and accident details should display all required victim and location information
**Validates: Requirements 6.3, 6.2**

**Property 16: Nearby helper identification**
*For any* accident location, the system should identify all registered users within 1-3 km radius and send them notifications with accident location and basic victim information
**Validates: Requirements 7.1, 7.2**

**Property 17: Helper response coordination**
*For any* nearby helper notification, the mobile app should display first-aid instructions and navigation, and the backend should track response status
**Validates: Requirements 7.3, 7.4**

**Property 18: Comprehensive system logging**
*For any* system operation, detailed logs with timestamps should be created, errors should be logged while maintaining availability, and complete audit trails should be maintained
**Validates: Requirements 8.1, 8.3, 8.5**

**Property 19: Delivery retry with exponential backoff**
*For any* failed alert delivery, the system should implement automatic retry logic with exponential backoff timing
**Validates: Requirements 8.2**

**Property 20: Data persistence and backup**
*For any* stored data, the system should ensure persistence and active backup mechanisms
**Validates: Requirements 8.4**

**Property 21: Simulation mode functionality**
*For any* demo mode activation, the system should provide accident simulation, generate realistic test data, clearly indicate simulation status, and allow manual network state toggling
**Validates: Requirements 9.1, 9.3, 9.4, 9.5**

**Property 22: Storage management efficiency**
*For any* locally stored data, the system should manage storage space efficiently and automatically clean up old data according to retention policies
**Validates: Requirements 10.3**

**Property 23: Network operation optimization**
*For any* network operation, the system should batch requests and use compression to minimize data usage
**Validates: Requirements 10.4**

## Error Handling

### Mobile Application Error Handling

**Sensor Failures**
- Graceful degradation when individual sensors become unavailable
- Fallback to available sensors with adjusted detection algorithms
- User notification when critical sensors are offline
- Automatic sensor recalibration and recovery attempts

**Connectivity Errors**
- Automatic detection of network state changes
- Seamless switching between communication layers
- Persistent retry mechanisms with intelligent backoff
- Local queue management with storage limits

**Battery and Performance Issues**
- Dynamic adjustment of sensor polling rates based on battery level
- Background processing optimization during low-power states
- Memory management and garbage collection optimization
- Thermal throttling protection for sustained operation

### Backend Server Error Handling

**Database Failures**
- Connection pooling with automatic failover
- Transaction rollback and data consistency protection
- Backup database activation for critical operations
- Data replication and synchronization recovery

**External Service Failures**
- SMS gateway failover between multiple providers
- Push notification service redundancy
- Mapping service fallback options
- Graceful degradation when external APIs are unavailable

**Load and Scalability Issues**
- Horizontal scaling with load balancers
- Queue-based processing for high-volume scenarios
- Rate limiting and throttling protection
- Circuit breaker patterns for external dependencies

### Web Dashboard Error Handling

**Real-time Connection Issues**
- Automatic reconnection with exponential backoff
- Offline mode with cached data display
- Connection status indicators for users
- Fallback to polling when WebSocket connections fail

**Data Consistency Issues**
- Optimistic updates with conflict resolution
- Data validation and sanitization
- Stale data detection and refresh mechanisms
- User notification of data synchronization issues

## Testing Strategy

### Dual Testing Approach

The system employs both unit testing and property-based testing to ensure comprehensive coverage and correctness validation.

**Unit Testing**
- Specific examples demonstrating correct behavior for critical functions
- Integration points between mobile app, backend, and dashboard components
- Edge cases such as boundary conditions and error scenarios
- Mock-based testing for external dependencies (SMS gateways, mapping services)

**Property-Based Testing**
- Universal properties verified across all valid inputs using **fast-check** for JavaScript/TypeScript components and **Kotest Property Testing** for Kotlin Android components
- Each property-based test configured to run a minimum of 100 iterations for thorough validation
- Each test tagged with comments explicitly referencing design document properties using format: **Feature: smart-accident-detection, Property {number}: {property_text}**
- Single property-based test implementation for each correctness property defined above

**Testing Framework Selection**
- **Android (Kotlin)**: JUnit 5 with Kotest for property-based testing, Mockk for mocking
- **Backend (Node.js)**: Jest with fast-check for property-based testing, Supertest for API testing
- **Frontend (React)**: Jest with React Testing Library, fast-check for property-based testing

**Integration Testing**
- End-to-end accident detection and alert delivery workflows
- Multi-layer communication system testing across different connectivity scenarios
- Real-time dashboard updates and synchronization testing
- Cross-platform data consistency validation

**Performance Testing**
- Battery consumption monitoring during continuous sensor operation
- Network bandwidth optimization validation
- Database query performance under high alert volumes
- Real-time update latency measurement

The testing strategy ensures that both concrete examples (unit tests) and universal behaviors (property tests) are validated, providing comprehensive coverage for the critical safety functions of the accident detection system.