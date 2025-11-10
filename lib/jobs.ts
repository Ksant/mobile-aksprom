import { env } from '@/lib/config'
import type { JobsAdapter } from '@/ports/jobs'
import { noopJobsAdapter } from '@/adapters/jobs/noop'
import { inngestJobsAdapter } from '@/adapters/jobs/inngest'

const registry: Record<string, JobsAdapter> = {
  noop: noopJobsAdapter,
  inngest: inngestJobsAdapter,
}

export const jobs: JobsAdapter = registry[env.JOB_ADAPTER] ?? noopJobsAdapter

