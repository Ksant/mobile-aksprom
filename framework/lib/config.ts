import { z } from 'zod'

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  // Database (optional for minimal profile)
  DATABASE_URL: z.string().optional(),

  // Background jobs / queue
  JOB_ADAPTER: z.enum(['noop', 'inngest']).default('noop'),

  // Inngest
  INNGEST_APP_ID: z.string().default('prps-nextjs'),
  INNGEST_EVENT_KEY: z.string().optional(),
  INNGEST_SIGNING_KEY: z.string().optional(),

  // Storage
  STORAGE_ADAPTER: z.enum(['noop', 'fs', 's3', 'supabase']).default('noop'),

  // AI provider
  AI_PROVIDER: z.enum(['noop', 'openai']).default('noop'),
  OPENAI_API_KEY: z.string().optional(),
})

export const env = EnvSchema.parse(process.env)

