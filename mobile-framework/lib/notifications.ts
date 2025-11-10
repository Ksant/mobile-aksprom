import type { NotificationsAdapter } from '@/ports/notifications'
import { noopNotificationsAdapter } from '@/adapters/notifications/noop'
import { env } from '@/lib/config'

/**
 * Notifications Factory
 * Selects notifications adapter based on validated environment configuration
 */

function getNotificationsAdapter(): NotificationsAdapter {
  switch (env.EXPO_PUBLIC_NOTIFICATIONS_ADAPTER) {
    case 'noop':
      return noopNotificationsAdapter
    // case 'expo':
    //   return expoNotificationsAdapter
    default:
      console.warn(
        `Unknown notifications adapter: ${env.EXPO_PUBLIC_NOTIFICATIONS_ADAPTER}, falling back to noop`
      )
      return noopNotificationsAdapter
  }
}

export const notifications = getNotificationsAdapter()
