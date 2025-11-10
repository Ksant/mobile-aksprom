export type JobEvent<T = unknown> = {
  name: string
  data?: T
}

export type ScheduleOptions = {
  runAt: Date | number
}

export type JobResult = {
  id?: string
}

export interface JobsAdapter {
  send<T = unknown>(event: JobEvent<T>): Promise<JobResult>
  schedule?<T = unknown>(event: JobEvent<T>, options: ScheduleOptions): Promise<JobResult>
}

