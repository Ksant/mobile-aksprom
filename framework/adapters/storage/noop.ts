import type { StorageAdapter, PutObjectParams, StoredObject } from '@/ports/storage'

export const noopStorageAdapter: StorageAdapter = {
  async put(params: PutObjectParams): Promise<StoredObject> {
    // eslint-disable-next-line no-console
    console.log('[storage:noop] put', { key: params.key, size: getSize(params.content) })
    return { key: params.key, size: getSize(params.content), contentType: params.contentType }
  },
  async get(key: string): Promise<Buffer | null> {
    // eslint-disable-next-line no-console
    console.log('[storage:noop] get', { key })
    return null
  },
  async delete(key: string): Promise<void> {
    // eslint-disable-next-line no-console
    console.log('[storage:noop] delete', { key })
  },
  async getSignedUrl(key: string): Promise<string | null> {
    // eslint-disable-next-line no-console
    console.log('[storage:noop] getSignedUrl', { key })
    return null
  },
}

function getSize(content: Buffer | Uint8Array | string): number | undefined {
  if (typeof content === 'string') return Buffer.byteLength(content)
  return content?.byteLength
}

