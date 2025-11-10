import { mkdir, writeFile, readFile, rm, stat } from 'fs/promises'
import { dirname, join, resolve } from 'path'
import type { StorageAdapter, PutObjectParams, StoredObject } from '@/ports/storage'

const BASE_DIR = resolve('.data/storage')

async function ensureDir(dir: string) {
  await mkdir(dir, { recursive: true })
}

function toPath(key: string) {
  // Prevent path traversal a bit by normalizing join
  return join(BASE_DIR, key)
}

export const fsStorageAdapter: StorageAdapter = {
  async put(params: PutObjectParams): Promise<StoredObject> {
    const filePath = toPath(params.key)
    await ensureDir(dirname(filePath))
    const data = typeof params.content === 'string' ? Buffer.from(params.content) : Buffer.from(params.content)
    await writeFile(filePath, data)
    const s = await stat(filePath)
    return { key: params.key, size: s.size, contentType: params.contentType }
  },
  async get(key: string): Promise<Buffer | null> {
    try {
      const filePath = toPath(key)
      return await readFile(filePath)
    } catch {
      return null
    }
  },
  async delete(key: string): Promise<void> {
    try {
      const filePath = toPath(key)
      await rm(filePath, { force: true })
    } catch {
      // ignore
    }
  },
  async getSignedUrl(key: string): Promise<string | null> {
    // Dev-friendly pseudo-URL pointing to local file path
    const filePath = toPath(key)
    return `file://${filePath}`
  },
}

