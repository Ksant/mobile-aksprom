import { env } from '@/lib/config'
import type { StorageAdapter } from '@/ports/storage'
import { noopStorageAdapter } from '@/adapters/storage/noop'
import { fsStorageAdapter } from '@/adapters/storage/fs'

const registry: Record<string, StorageAdapter> = {
  noop: noopStorageAdapter,
  fs: fsStorageAdapter,
}

export const storage: StorageAdapter = registry[env.STORAGE_ADAPTER] ?? noopStorageAdapter

