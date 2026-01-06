const logger = require('../utils/logger');

/**
 * Socket.IO service for real-time communication
 * Handles WebSocket connections and events for the dashboard
 */
const socketHandler = (io) => {
  logger.info('Socket.IO server initialized');

  // Middleware for authentication (placeholder)
  io.use((socket, next) => {
    // TODO: Implement JWT token verification for socket connections
    // For now, allow all connections in development
    const token = socket.handshake.auth.token;
    
    if (!token && process.env.NODE_ENV === 'production') {
      return next(new Error('Authentication error'));
    }

    // Add user info to socket (placeholder)
    socket.user = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      role: 'emergency_responder',
    };

    next();
  });

  // Handle new connections
  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`, {
      userId: socket.user?.id,
      userAgent: socket.handshake.headers['user-agent'],
      ip: socket.handshake.address,
    });

    // Join user to their personal room
    if (socket.user?.id) {
      socket.join(`user:${socket.user.id}`);
    }

    // Handle room joining
    socket.on('join_room', (room) => {
      if (typeof room === 'string' && room.length > 0) {
        socket.join(room);
        logger.info(`Client ${socket.id} joined room: ${room}`);
        
        // Send confirmation
        socket.emit('room_joined', { room, timestamp: new Date().toISOString() });
      }
    });

    // Handle room leaving
    socket.on('leave_room', (room) => {
      if (typeof room === 'string' && room.length > 0) {
        socket.leave(room);
        logger.info(`Client ${socket.id} left room: ${room}`);
        
        // Send confirmation
        socket.emit('room_left', { room, timestamp: new Date().toISOString() });
      }
    });

    // Handle dashboard subscription
    socket.on('subscribe_dashboard', () => {
      socket.join('dashboard');
      logger.info(`Client ${socket.id} subscribed to dashboard updates`);
      
      // Send current dashboard stats (placeholder)
      socket.emit('dashboard_stats_updated', {
        totalAlerts: 0,
        activeAlerts: 0,
        resolvedAlerts: 0,
        falsePositives: 0,
        averageResponseTime: 0,
        lastUpdated: new Date().toISOString(),
      });
    });

    // Handle alert subscription
    socket.on('subscribe_alerts', () => {
      socket.join('alerts');
      logger.info(`Client ${socket.id} subscribed to alert updates`);
    });

    // Handle helper subscription
    socket.on('subscribe_helpers', (location) => {
      if (location && location.latitude && location.longitude) {
        const helperRoom = `helpers:${location.latitude}:${location.longitude}`;
        socket.join(helperRoom);
        logger.info(`Client ${socket.id} subscribed to helper updates for location`);
      }
    });

    // Handle ping/pong for connection health
    socket.on('ping', () => {
      socket.emit('pong', { timestamp: new Date().toISOString() });
    });

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      logger.info(`Client disconnected: ${socket.id}`, {
        reason,
        userId: socket.user?.id,
      });
    });

    // Handle connection errors
    socket.on('error', (error) => {
      logger.error(`Socket error for client ${socket.id}:`, error);
    });
  });

  // Utility functions for emitting events
  const socketService = {
    // Emit to all connected clients
    emitToAll: (event, data) => {
      io.emit(event, data);
      logger.info(`Emitted ${event} to all clients`);
    },

    // Emit to specific room
    emitToRoom: (room, event, data) => {
      io.to(room).emit(event, data);
      logger.info(`Emitted ${event} to room: ${room}`);
    },

    // Emit to specific user
    emitToUser: (userId, event, data) => {
      io.to(`user:${userId}`).emit(event, data);
      logger.info(`Emitted ${event} to user: ${userId}`);
    },

    // Emit alert created
    emitAlertCreated: (alert) => {
      io.to('dashboard').emit('alert_created', alert);
      io.to('alerts').emit('alert_created', alert);
      logger.info(`Emitted alert_created for alert: ${alert.id}`);
    },

    // Emit alert updated
    emitAlertUpdated: (alert) => {
      io.to('dashboard').emit('alert_updated', alert);
      io.to('alerts').emit('alert_updated', alert);
      logger.info(`Emitted alert_updated for alert: ${alert.id}`);
    },

    // Emit alert status changed
    emitAlertStatusChanged: (alertId, status) => {
      const data = { alertId, status, timestamp: new Date().toISOString() };
      io.to('dashboard').emit('alert_status_changed', data);
      io.to('alerts').emit('alert_status_changed', data);
      logger.info(`Emitted alert_status_changed for alert: ${alertId}`);
    },

    // Emit response action added
    emitResponseActionAdded: (action) => {
      io.to('dashboard').emit('response_action_added', action);
      logger.info(`Emitted response_action_added for alert: ${action.alertId}`);
    },

    // Emit nearby helper responded
    emitNearbyHelperResponded: (helper) => {
      io.to('dashboard').emit('nearby_helper_responded', helper);
      const helperRoom = `helpers:${helper.location?.latitude}:${helper.location?.longitude}`;
      io.to(helperRoom).emit('nearby_helper_responded', helper);
      logger.info(`Emitted nearby_helper_responded for helper: ${helper.id}`);
    },

    // Emit dashboard stats updated
    emitDashboardStatsUpdated: (stats) => {
      io.to('dashboard').emit('dashboard_stats_updated', stats);
      logger.info('Emitted dashboard_stats_updated');
    },

    // Emit user location updated
    emitUserLocationUpdated: (userId, location) => {
      const data = { userId, location, timestamp: new Date().toISOString() };
      io.to('dashboard').emit('user_location_updated', data);
      logger.info(`Emitted user_location_updated for user: ${userId}`);
    },

    // Get connected clients count
    getConnectedClientsCount: () => {
      return io.engine.clientsCount;
    },

    // Get clients in room
    getClientsInRoom: async (room) => {
      const sockets = await io.in(room).fetchSockets();
      return sockets.length;
    },
  };

  // Attach socket service to io instance for access from other modules
  io.socketService = socketService;

  return socketService;
};

module.exports = socketHandler;