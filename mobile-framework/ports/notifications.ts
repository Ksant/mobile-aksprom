/**
 * Notifications Port
 * Defines interface for push notifications
 */

export interface NotificationPayload {
  title: string
  body: string
  data?: Record<string, unknown>
  badge?: number
  sound?: string | boolean
}

export interface NotificationsAdapter {
  /**
   * Request permissions for notifications
   */
  requestPermissions(): Promise<{ granted: boolean }>

  /**
   * Send a local notification
   */
  sendLocal(_notification: NotificationPayload): Promise<string>

  /**
   * Schedule a local notification
   */
  scheduleLocal(_params: {
    notification: NotificationPayload
    trigger: Date | { seconds: number }
  }): Promise<string>

  /**
   * Cancel a scheduled notification
   */
  cancel(_notificationId: string): Promise<void>

  /**
   * Cancel all scheduled notifications
   */
  cancelAll(): Promise<void>

  /**
   * Get push notification token
   */
  getToken(): Promise<string | null>

  /**
   * Register for remote notifications
   */
  registerForRemoteNotifications(): Promise<string>
}
