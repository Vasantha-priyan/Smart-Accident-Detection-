const admin = require('firebase-admin');
const config = require('./config');
const logger = require('../utils/logger');

let firebaseApp = null;

/**
 * Initialize Firebase Admin SDK
 */
const initializeFirebase = async () => {
  try {
    // Skip Firebase initialization if credentials are not provided (development mode)
    if (!config.firebase.projectId || !config.firebase.privateKey) {
      logger.warn('Firebase credentials not provided, skipping Firebase initialization');
      return null;
    }

    // Create service account credentials
    const serviceAccount = {
      type: 'service_account',
      project_id: config.firebase.projectId,
      private_key_id: config.firebase.privateKeyId,
      private_key: config.firebase.privateKey,
      client_email: config.firebase.clientEmail,
      client_id: config.firebase.clientId,
      auth_uri: config.firebase.authUri,
      token_uri: config.firebase.tokenUri,
      auth_provider_x509_cert_url: config.firebase.authProviderCertUrl,
      client_x509_cert_url: config.firebase.clientCertUrl,
    };

    // Initialize Firebase Admin
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: config.firebase.projectId,
    });

    logger.info('Firebase initialized successfully');
    return firebaseApp;
  } catch (error) {
    logger.error('Firebase initialization failed:', error);
    
    // For development, continue without Firebase if it's not available
    if (config.isDevelopment) {
      logger.warn('Continuing without Firebase in development mode');
      return null;
    }
    
    throw error;
  }
};

/**
 * Get Firebase app instance
 */
const getFirebaseApp = () => {
  return firebaseApp;
};

/**
 * Send push notification to a device
 */
const sendPushNotification = async (deviceToken, notification, data = {}) => {
  if (!firebaseApp) {
    logger.warn('Firebase not available, skipping push notification');
    return { success: false, error: 'Firebase not initialized' };
  }

  try {
    const message = {
      token: deviceToken,
      notification: {
        title: notification.title,
        body: notification.body,
        imageUrl: notification.imageUrl,
      },
      data: {
        ...data,
        timestamp: new Date().toISOString(),
      },
      android: {
        priority: 'high',
        notification: {
          channelId: 'emergency_alerts',
          priority: 'high',
          defaultSound: true,
          defaultVibrateTimings: true,
        },
      },
      apns: {
        payload: {
          aps: {
            alert: {
              title: notification.title,
              body: notification.body,
            },
            sound: 'default',
            badge: 1,
          },
        },
      },
    };

    const response = await admin.messaging().send(message);
    logger.info('Push notification sent successfully:', response);
    
    return { success: true, messageId: response };
  } catch (error) {
    logger.error('Failed to send push notification:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send push notification to multiple devices
 */
const sendMulticastNotification = async (deviceTokens, notification, data = {}) => {
  if (!firebaseApp) {
    logger.warn('Firebase not available, skipping multicast notification');
    return { success: false, error: 'Firebase not initialized' };
  }

  if (!deviceTokens || deviceTokens.length === 0) {
    return { success: false, error: 'No device tokens provided' };
  }

  try {
    const message = {
      tokens: deviceTokens,
      notification: {
        title: notification.title,
        body: notification.body,
        imageUrl: notification.imageUrl,
      },
      data: {
        ...data,
        timestamp: new Date().toISOString(),
      },
      android: {
        priority: 'high',
        notification: {
          channelId: 'emergency_alerts',
          priority: 'high',
          defaultSound: true,
          defaultVibrateTimings: true,
        },
      },
      apns: {
        payload: {
          aps: {
            alert: {
              title: notification.title,
              body: notification.body,
            },
            sound: 'default',
            badge: 1,
          },
        },
      },
    };

    const response = await admin.messaging().sendMulticast(message);
    
    logger.info(`Multicast notification sent: ${response.successCount}/${deviceTokens.length} successful`);
    
    if (response.failureCount > 0) {
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          logger.error(`Failed to send to token ${deviceTokens[idx]}:`, resp.error);
        }
      });
    }
    
    return {
      success: true,
      successCount: response.successCount,
      failureCount: response.failureCount,
      responses: response.responses,
    };
  } catch (error) {
    logger.error('Failed to send multicast notification:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send notification to a topic
 */
const sendTopicNotification = async (topic, notification, data = {}) => {
  if (!firebaseApp) {
    logger.warn('Firebase not available, skipping topic notification');
    return { success: false, error: 'Firebase not initialized' };
  }

  try {
    const message = {
      topic: topic,
      notification: {
        title: notification.title,
        body: notification.body,
        imageUrl: notification.imageUrl,
      },
      data: {
        ...data,
        timestamp: new Date().toISOString(),
      },
      android: {
        priority: 'high',
        notification: {
          channelId: 'emergency_alerts',
          priority: 'high',
          defaultSound: true,
          defaultVibrateTimings: true,
        },
      },
      apns: {
        payload: {
          aps: {
            alert: {
              title: notification.title,
              body: notification.body,
            },
            sound: 'default',
            badge: 1,
          },
        },
      },
    };

    const response = await admin.messaging().send(message);
    logger.info('Topic notification sent successfully:', response);
    
    return { success: true, messageId: response };
  } catch (error) {
    logger.error('Failed to send topic notification:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Verify Firebase ID token
 */
const verifyIdToken = async (idToken) => {
  if (!firebaseApp) {
    throw new Error('Firebase not initialized');
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return { success: true, user: decodedToken };
  } catch (error) {
    logger.error('Failed to verify ID token:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  initializeFirebase,
  getFirebaseApp,
  sendPushNotification,
  sendMulticastNotification,
  sendTopicNotification,
  verifyIdToken,
};