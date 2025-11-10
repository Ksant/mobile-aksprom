import { describe, it, expect, vi, beforeEach } from 'vitest'

describe('env config', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('parses defaults without throwing', async () => {
    const mod = await import('@/lib/config')
    const env = mod.env
    expect(env.NODE_ENV).toBeDefined()
    expect(env.JOB_ADAPTER).toBe('noop')
    expect(env.STORAGE_ADAPTER).toBe('noop')
    expect(env.AI_PROVIDER).toBe('noop')
  })
})

