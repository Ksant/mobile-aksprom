import type { StorageAdapter } from '@/ports/storage'
import { noopStorageAdapter } from '@/adapters/storage/noop'
import { env } from '@/lib/config'

/**
 * Storage Factory
 * Selects storage adapter based on validated environment configuration
 */

function getStorageAdapter(): StorageAdapter {
  switch (env.EXPO_PUBLIC_STORAGE_ADAPTER) {
    case 'noop':
      return noopStorageAdapter
    // case 'expo-fs':
    //   return expoFsStorageAdapter
    // case 's3':
    //   return s3StorageAdapter
    // case 'supabase':
    //   return supabaseStorageAdapter
    default:
      console.warn(
        `Unknown storage adapter: ${env.EXPO_PUBLIC_STORAGE_ADAPTER}, falling back to noop`
      )
      return noopStorageAdapter
  }
}

export const storage = getStorageAdapter()
