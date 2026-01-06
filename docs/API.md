# Smart Accident Detection API Documentation

## Overview

The Smart Accident Detection API provides endpoints for managing accident alerts, user profiles, emergency contacts, and real-time emergency response coordination.

**Base URL**: `https://api.smartaccident.com/v1/`  
**Authentication**: JWT Bearer Token  
**Content-Type**: `application/json`

## Authentication

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user-123",
      "name": "John Doe",
      "email": "user@example.com",
      "role": "emergency_responder"
    }
  }
}
```

### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Accident Alerts

### Create Alert (Mobile App)
```http
POST /api/alerts
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "user-123",
  "location": {
    "latitude": 37.7749,
    "longitude": -122.4194,
    "accuracy": 5.0,
    "timestamp": "2024-01-06T10:30:00Z"
  },
  "sensorData": [
    {
      "sensorType": "accelerometer",
      "timestamp": "2024-01-06T10:30:00Z",
      "values": [15.2, -8.1, 12.5],
      "accuracy": 0.1
    }
  ],
  "confidence": 0.95
}
```

### Get Alerts (Dashboard)
```http
GET /api/alerts?page=1&limit=25&status=active&severity=high
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "alert-123",
      "userId": "user-123",
      "timestamp": "2024-01-06T10:30:00Z",
      "location": {
        "latitude": 37.7749,
        "longitude": -122.4194,
        "accuracy": 5.0
      },
      "status": "active",
      "severity": "high",
      "confidence": 0.95,
      "responseActions": [],
      "nearbyHelpers": []
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 150,
    "totalPages": 6
  }
}
```

### Update Alert Status
```http
PATCH /api/alerts/:alertId/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "responding",
  "notes": "Emergency services dispatched"
}
```

## User Management

### Get User Profile
```http
GET /api/users/:userId
Authorization: Bearer <token>
```

### Update User Profile
```http
PUT /api/users/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "bloodGroup": "O+",
  "phoneNumber": "+1234567890",
  "emergencyContacts": [
    {
      "name": "Jane Doe",
      "phoneNumber": "+1234567891",
      "relationship": "Spouse",
      "priority": 1
    }
  ]
}
```

## Emergency Contacts

### Add Emergency Contact
```http
POST /api/users/:userId/contacts
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Emergency Contact",
  "phoneNumber": "+1234567890",
  "relationship": "Friend",
  "priority": 2,
  "notificationPreferences": [
    {
      "type": "sms",
      "enabled": true
    },
    {
      "type": "push",
      "enabled": true
    }
  ]
}
```

## Notifications

### Send Emergency Notification
```http
POST /api/notifications/emergency
Authorization: Bearer <token>
Content-Type: application/json

{
  "alertId": "alert-123",
  "recipients": ["+1234567890", "+1234567891"],
  "message": "Emergency alert: Accident detected at coordinates...",
  "channels": ["sms", "push"]
}
```

## Nearby Helpers

### Get Nearby Helpers
```http
GET /api/helpers/nearby?lat=37.7749&lng=-122.4194&radius=3
Authorization: Bearer <token>
```

### Respond to Helper Request
```http
POST /api/helpers/respond
Authorization: Bearer <token>
Content-Type: application/json

{
  "alertId": "alert-123",
  "response": "accepted",
  "estimatedArrival": "2024-01-06T10:45:00Z"
}
```

## Dashboard Analytics

### Get Dashboard Stats
```http
GET /api/dashboard/stats?period=24h
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalAlerts": 1250,
    "activeAlerts": 15,
    "resolvedAlerts": 1200,
    "falsePositives": 35,
    "averageResponseTime": 180,
    "alertsByHour": [
      {"hour": 0, "count": 5, "severity": "low"},
      {"hour": 1, "count": 3, "severity": "medium"}
    ],
    "lastUpdated": "2024-01-06T10:30:00Z"
  }
}
```

## WebSocket Events

### Connection
```javascript
const socket = io('wss://api.smartaccident.com', {
  auth: {
    token: 'your-jwt-token'
  }
});
```

### Events

#### Client to Server
- `join_room`: Join a specific room (e.g., 'dashboard', 'alerts')
- `leave_room`: Leave a room

#### Server to Client
- `alert_created`: New accident alert created
- `alert_updated`: Alert information updated
- `alert_status_changed`: Alert status changed
- `response_action_added`: New response action added
- `nearby_helper_responded`: Helper responded to request
- `dashboard_stats_updated`: Dashboard statistics updated

## Error Responses

All API endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Invalid request data",
  "code": "VALIDATION_ERROR",
  "details": {
    "field": "phoneNumber",
    "message": "Phone number must be at least 10 digits"
  },
  "timestamp": "2024-01-06T10:30:00Z",
  "requestId": "req-123"
}
```

### Common Error Codes
- `VALIDATION_ERROR`: Request validation failed
- `AUTHENTICATION_ERROR`: Invalid or missing authentication
- `AUTHORIZATION_ERROR`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `RATE_LIMIT_EXCEEDED`: Too many requests
- `INTERNAL_ERROR`: Server error

## Rate Limiting

- **General API**: 100 requests per 15 minutes per IP
- **Emergency Alerts**: 10 requests per minute per user
- **Authentication**: 5 requests per minute per IP

Rate limit headers are included in responses:
- `X-RateLimit-Limit`: Request limit
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset time (Unix timestamp)

## SDK Examples

### JavaScript/Node.js
```javascript
const SmartAccidentAPI = require('@smartaccident/api-client');

const client = new SmartAccidentAPI({
  baseURL: 'https://api.smartaccident.com/v1',
  token: 'your-jwt-token'
});

// Create alert
const alert = await client.alerts.create({
  userId: 'user-123',
  location: { latitude: 37.7749, longitude: -122.4194 },
  confidence: 0.95
});
```

### Android/Kotlin
```kotlin
val apiClient = SmartAccidentApiClient(
    baseUrl = "https://api.smartaccident.com/v1",
    token = "your-jwt-token"
)

// Create alert
val alert = apiClient.alerts.create(
    CreateAlertRequest(
        userId = "user-123",
        location = GPSCoordinate(37.7749, -122.4194),
        confidence = 0.95f
    )
)
```

## Testing

### Postman Collection
Import the Postman collection: [Smart Accident Detection API.postman_collection.json](./postman/collection.json)

### cURL Examples
```bash
# Login
curl -X POST https://api.smartaccident.com/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get alerts
curl -X GET https://api.smartaccident.com/v1/alerts \
  -H "Authorization: Bearer your-jwt-token"
```

## Support

For API support and questions:
- Email: api-support@smartaccident.com
- Documentation: https://docs.smartaccident.com
- Status Page: https://status.smartaccident.com