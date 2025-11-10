import type { StorageAdapter } from '@/ports/storage'

/**
 * Noop Storage Adapter
 * Console-only implementation for development
 */
export const noopStorageAdapter: StorageAdapter = {
  async upload(params) {
    console.log('[Storage] Upload (noop):', params.path)
    return {
      url: `noop://storage/${params.path}`,
      path: params.path,
    }
  },

  async download(params) {
    console.log('[Storage] Download (noop):', params.path)
    return {
      data: new ArrayBuffer(0),
      contentType: 'application/octet-stream',
    }
  },

  async delete(params) {
    console.log('[Storage] Delete (noop):', params.path)
  },

  async list(params) {
    console.log('[Storage] List (noop):', params.prefix)
    return []
  },

  async getMetadata(params) {
    console.log('[Storage] GetMetadata (noop):', params.path)
    return {
      size: 0,
      contentType: 'application/octet-stream',
    }
  },
}
