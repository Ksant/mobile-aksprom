import { describe, it, expect, vi, beforeEach } from 'vitest'
import { rm } from 'fs/promises'

describe('storage adapter (fs)', () => {
  beforeEach(async () => {
    vi.resetModules()
    process.env.STORAGE_ADAPTER = 'fs'
    // Clean possible previous data
    await rm('.data/storage/test', { recursive: true, force: true })
  })

  it('put/get/delete works with fs adapter', async () => {
    const { storage } = await import('@/lib/storage')
    const key = `test/${Date.now()}.txt`
    const content = 'hello-world'
    const putRes = await storage.put({ key, content, contentType: 'text/plain' })
    expect(putRes.key).toBe(key)

    const buf = await storage.get(key)
    expect(buf?.toString()).toBe(content)

    await storage.delete(key)
    const after = await storage.get(key)
    expect(after).toBeNull()
  })
})

