import type { JobsAdapter, JobEvent, JobResult } from '@/ports/jobs'
import { inngest } from '@/inngest/client'

export const inngestJobsAdapter: JobsAdapter = {
  async send<T = unknown>(event: JobEvent<T>): Promise<JobResult> {
    await inngest.send({ name: event.name, data: event.data as any })
    return {}
  },
}

