<<<<<<< HEAD
# Smart Accident Detection and Emergency Response System

A comprehensive full-stack application designed to automatically detect vehicle accidents using mobile sensors and provide multi-layered emergency communication to save lives within the golden hour.

## System Overview

The system consists of three main components:
- **Android Mobile App**: Real-time sensor monitoring and accident detection
- **Backend Server**: Alert processing, notification coordination, and API services
- **Web Dashboard**: Emergency response interface for authorities and hospitals

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Android App   │    │  Backend Server │    │  Web Dashboard  │
│                 │    │                 │    │                 │
│ • Sensor Monitor│◄──►│ • REST API      │◄──►│ • Real-time UI  │
│ • Accident Det. │    │ • Notifications │    │ • Alert Monitor │
│ • Multi-layer   │    │ • User Mgmt     │    │ • Maps & Status │
│   Communication │    │ • Location Svc  │    │ • Auth & Roles  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Key Features

### 🚨 Accident Detection
- Multi-sensor analysis (accelerometer, gyroscope, GPS)
- Rule-based detection with configurable thresholds
- 10-second cancellation window to prevent false alerts
- Noise filtering and confidence scoring

### 📱 Multi-Layer Communication
- **Layer 1**: Internet API (primary)
- **Layer 2**: SMS fallback (mobile signal only)
- **Layer 3**: Store-and-forward queue (offline)

### 🆘 Emergency Response
- Automatic emergency contact notification
- Nearby helper identification (1-3km radius)
- Real-time dashboard for authorities
- Comprehensive logging and audit trails

### 🔧 Demo & Testing
- Simulation mode for demonstrations
- Connectivity scenario testing
- Performance optimization
- Battery-efficient operation

## Project Structure

```
smart-accident-detection/
├── android/                 # Android mobile application
│   ├── app/
│   │   ├── src/main/java/com/smartaccident/
│   │   │   ├── ui/          # MVVM UI components
│   │   │   ├── data/        # Repository & data sources
│   │   │   ├── domain/      # Business logic & use cases
│   │   │   ├── sensors/     # Sensor monitoring services
│   │   │   ├── detection/   # Accident detection engine
│   │   │   └── communication/ # Multi-layer alert system
│   │   └── build.gradle
│   └── build.gradle
├── backend/                 # Node.js backend server
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── services/        # Business logic services
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Auth & validation
│   │   └── utils/           # Helper utilities
│   ├── config/              # Database & environment config
│   └── package.json
├── dashboard/               # React web dashboard
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API clients
│   │   ├── store/           # Redux state management
│   │   └── utils/           # Helper utilities
│   ├── public/
│   └── package.json
├── docs/                    # Documentation
└── docker-compose.yml       # Development environment
```

## Technology Stack

### Mobile (Android)
- **Language**: Kotlin
- **Architecture**: MVVM with Repository pattern
- **Database**: Room with SQLCipher encryption
- **Networking**: Retrofit + OkHttp
- **Background**: WorkManager
- **Testing**: JUnit 5 + Kotest

### Backend (Node.js)
- **Runtime**: Node.js + Express.js
- **Database**: PostgreSQL + Redis
- **Authentication**: JWT
- **Real-time**: Socket.IO
- **SMS**: Twilio API
- **Push**: Firebase Cloud Messaging
- **Testing**: Jest + fast-check

### Frontend (React)
- **Framework**: React + TypeScript
- **State**: Redux Toolkit
- **UI**: Material-UI
- **Maps**: Google Maps API
- **Build**: Vite
- **Testing**: Jest + React Testing Library

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Android Studio
- Google Maps API key
- Twilio account (for SMS)
- Firebase project (for push notifications)

### Development Setup

1. **Clone and setup**
   ```bash
   git clone <repository>
   cd smart-accident-detection
   ```

2. **Backend setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure database and API keys in .env
   npm run dev
   ```

3. **Dashboard setup**
   ```bash
   cd dashboard
   npm install
   cp .env.example .env
   # Configure API endpoints in .env
   npm run dev
   ```

4. **Android setup**
   - Open `android/` in Android Studio
   - Configure Google Maps API key in `local.properties`
   - Build and run on device/emulator

### Docker Development
```bash
docker-compose up -d
```

## API Documentation

The backend provides comprehensive REST APIs documented with OpenAPI/Swagger:
- **Accident Alerts**: `/api/alerts`
- **User Management**: `/api/users`
- **Emergency Contacts**: `/api/contacts`
- **Notifications**: `/api/notifications`
- **Dashboard**: `/api/dashboard`

Access API docs at: `http://localhost:3000/api-docs`

## Testing

### Run All Tests
```bash
# Backend tests
cd backend && npm test

# Dashboard tests  
cd dashboard && npm test

# Android tests
cd android && ./gradlew test
```

### Property-Based Testing
The system includes comprehensive property-based tests for critical safety functions:
- Accident detection algorithms
- Multi-layer communication reliability
- Data synchronization consistency
- Notification delivery guarantees

## Deployment

### Production Deployment
1. **Backend**: Deploy to cloud platform (AWS, GCP, Azure)
2. **Database**: Managed PostgreSQL + Redis
3. **Dashboard**: Static hosting (Netlify, Vercel)
4. **Android**: Google Play Store

### Environment Configuration
- Development: Local services
- Staging: Cloud services with test data
- Production: Full cloud deployment with monitoring

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the API documentation

---

=======
# Smart Accident Detection and Emergency Response System

A comprehensive full-stack application designed to automatically detect vehicle accidents using mobile sensors and provide multi-layered emergency communication to save lives within the golden hour.

## System Overview

The system consists of three main components:
- **Android Mobile App**: Real-time sensor monitoring and accident detection
- **Backend Server**: Alert processing, notification coordination, and API services
- **Web Dashboard**: Emergency response interface for authorities and hospitals

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Android App   │    │  Backend Server │    │  Web Dashboard  │
│                 │    │                 │    │                 │
│ • Sensor Monitor│◄──►│ • REST API      │◄──►│ • Real-time UI  │
│ • Accident Det. │    │ • Notifications │    │ • Alert Monitor │
│ • Multi-layer   │    │ • User Mgmt     │    │ • Maps & Status │
│   Communication │    │ • Location Svc  │    │ • Auth & Roles  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Key Features

### 🚨 Accident Detection
- Multi-sensor analysis (accelerometer, gyroscope, GPS)
- Rule-based detection with configurable thresholds
- 10-second cancellation window to prevent false alerts
- Noise filtering and confidence scoring

### 📱 Multi-Layer Communication
- **Layer 1**: Internet API (primary)
- **Layer 2**: SMS fallback (mobile signal only)
- **Layer 3**: Store-and-forward queue (offline)

### 🆘 Emergency Response
- Automatic emergency contact notification
- Nearby helper identification (1-3km radius)
- Real-time dashboard for authorities
- Comprehensive logging and audit trails

### 🔧 Demo & Testing
- Simulation mode for demonstrations
- Connectivity scenario testing
- Performance optimization
- Battery-efficient operation

## Project Structure

```
smart-accident-detection/
├── android/                 # Android mobile application
│   ├── app/
│   │   ├── src/main/java/com/smartaccident/
│   │   │   ├── ui/          # MVVM UI components
│   │   │   ├── data/        # Repository & data sources
│   │   │   ├── domain/      # Business logic & use cases
│   │   │   ├── sensors/     # Sensor monitoring services
│   │   │   ├── detection/   # Accident detection engine
│   │   │   └── communication/ # Multi-layer alert system
│   │   └── build.gradle
│   └── build.gradle
├── backend/                 # Node.js backend server
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── services/        # Business logic services
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Auth & validation
│   │   └── utils/           # Helper utilities
│   ├── config/              # Database & environment config
│   └── package.json
├── dashboard/               # React web dashboard
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API clients
│   │   ├── store/           # Redux state management
│   │   └── utils/           # Helper utilities
│   ├── public/
│   └── package.json
├── docs/                    # Documentation
└── docker-compose.yml       # Development environment
```

## Technology Stack

### Mobile (Android)
- **Language**: Kotlin
- **Architecture**: MVVM with Repository pattern
- **Database**: Room with SQLCipher encryption
- **Networking**: Retrofit + OkHttp
- **Background**: WorkManager
- **Testing**: JUnit 5 + Kotest

### Backend (Node.js)
- **Runtime**: Node.js + Express.js
- **Database**: PostgreSQL + Redis
- **Authentication**: JWT
- **Real-time**: Socket.IO
- **SMS**: Twilio API
- **Push**: Firebase Cloud Messaging
- **Testing**: Jest + fast-check

### Frontend (React)
- **Framework**: React + TypeScript
- **State**: Redux Toolkit
- **UI**: Material-UI
- **Maps**: Google Maps API
- **Build**: Vite
- **Testing**: Jest + React Testing Library

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Android Studio
- Google Maps API key
- Twilio account (for SMS)
- Firebase project (for push notifications)

### Development Setup

1. **Clone and setup**
   ```bash
   git clone <repository>
   cd smart-accident-detection
   ```

2. **Backend setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Configure database and API keys in .env
   npm run dev
   ```

3. **Dashboard setup**
   ```bash
   cd dashboard
   npm install
   cp .env.example .env
   # Configure API endpoints in .env
   npm run dev
   ```

4. **Android setup**
   - Open `android/` in Android Studio
   - Configure Google Maps API key in `local.properties`
   - Build and run on device/emulator

### Docker Development
```bash
docker-compose up -d
```

## API Documentation

The backend provides comprehensive REST APIs documented with OpenAPI/Swagger:
- **Accident Alerts**: `/api/alerts`
- **User Management**: `/api/users`
- **Emergency Contacts**: `/api/contacts`
- **Notifications**: `/api/notifications`
- **Dashboard**: `/api/dashboard`

Access API docs at: `http://localhost:3000/api-docs`

## Testing

### Run All Tests
```bash
# Backend tests
cd backend && npm test

# Dashboard tests  
cd dashboard && npm test

# Android tests
cd android && ./gradlew test
```

### Property-Based Testing
The system includes comprehensive property-based tests for critical safety functions:
- Accident detection algorithms
- Multi-layer communication reliability
- Data synchronization consistency
- Notification delivery guarantees

## Deployment

### Production Deployment
1. **Backend**: Deploy to cloud platform (AWS, GCP, Azure)
2. **Database**: Managed PostgreSQL + Redis
3. **Dashboard**: Static hosting (Netlify, Vercel)
4. **Android**: Google Play Store

### Environment Configuration
- Development: Local services
- Staging: Cloud services with test data
- Production: Full cloud deployment with monitoring

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the API documentation

---

>>>>>>> 3611d1e205b2f4fb720c1ecea5b1f6306d2ff35d
**⚠️ Important**: This system is designed for emergency response. Ensure proper testing and validation before deployment in production environments where lives may depend on its reliability.