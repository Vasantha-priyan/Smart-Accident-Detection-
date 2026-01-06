package com.smartaccident.detection

import android.app.Application
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build
import androidx.work.Configuration
import androidx.work.WorkManager
import com.smartaccident.detection.di.appModule
import com.smartaccident.detection.utils.Constants
import org.koin.android.ext.koin.androidContext
import org.koin.android.ext.koin.androidLogger
import org.koin.core.context.startKoin
import org.koin.core.logger.Level

/**
 * Application class for Smart Accident Detection system
 * Initializes dependency injection, notification channels, and background services
 */
class SmartAccidentApplication : Application(), Configuration.Provider {

    override fun onCreate() {
        super.onCreate()
        
        // Initialize Koin dependency injection
        startKoin {
            androidLogger(Level.ERROR)
            androidContext(this@SmartAccidentApplication)
            modules(appModule)
        }
        
        // Create notification channels
        createNotificationChannels()
        
        // Initialize WorkManager
        WorkManager.initialize(this, workManagerConfiguration)
    }

    /**
     * Creates notification channels for different types of alerts
     */
    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            
            // Emergency alerts channel
            val emergencyChannel = NotificationChannel(
                Constants.NOTIFICATION_CHANNEL_EMERGENCY,
                "Emergency Alerts",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Critical accident detection alerts"
                enableVibration(true)
                enableLights(true)
                setBypassDnd(true)
                lockscreenVisibility = android.app.Notification.VISIBILITY_PUBLIC
            }
            
            // Nearby helper alerts channel
            val helperChannel = NotificationChannel(
                Constants.NOTIFICATION_CHANNEL_HELPER,
                "Nearby Helper Alerts",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Notifications for nearby accident assistance"
                enableVibration(true)
                enableLights(true)
            }
            
            // System status channel
            val statusChannel = NotificationChannel(
                Constants.NOTIFICATION_CHANNEL_STATUS,
                "System Status",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Background service status and monitoring"
                enableVibration(false)
                enableLights(false)
            }
            
            // General notifications channel
            val generalChannel = NotificationChannel(
                Constants.NOTIFICATION_CHANNEL_GENERAL,
                "General Notifications",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "General app notifications and updates"
            }
            
            notificationManager.createNotificationChannels(listOf(
                emergencyChannel,
                helperChannel,
                statusChannel,
                generalChannel
            ))
        }
    }

    /**
     * WorkManager configuration for background tasks
     */
    override val workManagerConfiguration: Configuration
        get() = Configuration.Builder()
            .setMinimumLoggingLevel(android.util.Log.INFO)
            .build()
}