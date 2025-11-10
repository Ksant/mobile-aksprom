import type { JobsAdapter, JobEvent, JobResult, ScheduleOptions } from '@/ports/jobs'

export const noopJobsAdapter: JobsAdapter = {
  async send<T = unknown>(event: JobEvent<T>): Promise<JobResult> {
    // eslint-disable-next-line no-console
    console.log('[jobs:noop] send', event)
    return { id: undefined }
  },
  async schedule<T = unknown>(event: JobEvent<T>, options: ScheduleOptions): Promise<JobResult> {
    // eslint-disable-next-line no-console
    console.log('[jobs:noop] schedule', { event, options })
    return { id: undefined }
  },
}

