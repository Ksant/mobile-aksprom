import type { NotificationsAdapter, NotificationPayload } from '@/ports/notifications'

/**
 * Noop Notifications Adapter
 * Console-only implementation for development
 */
export const noopNotificationsAdapter: NotificationsAdapter = {
  async requestPermissions() {
    console.log('[Notifications] Request permissions (noop)')
    return { granted: true }
  },

  async sendLocal(notification: NotificationPayload) {
    console.log('[Notifications] Send local (noop):', notification)
    return 'noop-notification-id'
  },

  async scheduleLocal(params) {
    console.log('[Notifications] Schedule local (noop):', params)
    return 'noop-scheduled-id'
  },

  async cancel(notificationId: string) {
    console.log('[Notifications] Cancel (noop):', notificationId)
  },

  async cancelAll() {
    console.log('[Notifications] Cancel all (noop)')
  },

  async getToken() {
    console.log('[Notifications] Get token (noop)')
    return null
  },

  async registerForRemoteNotifications() {
    console.log('[Notifications] Register for remote (noop)')
    return 'noop-push-token'
  },
}
