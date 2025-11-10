import { describe, it, expect, vi } from 'vitest'

describe('jobs adapter (noop)', () => {
  it('send resolves and logs', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
    const { jobs } = await import('@/lib/jobs')
    const res = await jobs.send({ name: 'test.event', data: { a: 1 } })
    expect(res).toBeDefined()
    expect(consoleSpy).toHaveBeenCalled()
    consoleSpy.mockRestore()
  })
})

