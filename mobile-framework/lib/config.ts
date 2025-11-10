import { z } from 'zod'

/**
 * Environment Configuration with Zod Validation
 *
 * All public environment variables in Expo must have EXPO_PUBLIC_ prefix
 * This module validates all env vars on app start and provides type-safe access
 */

const EnvSchema = z.object({
  // Node environment
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  // Adapter configuration
  EXPO_PUBLIC_STORAGE_ADAPTER: z
    .enum(['noop', 'expo-fs', 's3', 'supabase'])
    .default('noop')
    .describe('Storage adapter implementation'),

  EXPO_PUBLIC_NOTIFICATIONS_ADAPTER: z
    .enum(['noop', 'expo'])
    .default('noop')
    .describe('Notifications adapter implementation'),

  // API configuration
  EXPO_PUBLIC_API_URL: z
    .string()
    .url()
    .optional()
    .describe('Backend API base URL'),

  // Feature flags
  EXPO_PUBLIC_ENABLE_ANALYTICS: z
    .string()
    .default('false')
    .transform((val) => val === 'true')
    .describe('Enable analytics tracking'),

  EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS: z
    .string()
    .default('false')
    .transform((val) => val === 'true')
    .describe('Enable push notifications'),

  // Optional: API keys (only if needed)
  EXPO_PUBLIC_SENTRY_DSN: z
    .string()
    .optional()
    .describe('Sentry DSN for error tracking'),

  // Add more environment variables as needed
})

export type Env = z.infer<typeof EnvSchema>

/**
 * Validates and exports environment configuration
 * Throws error on app start if validation fails
 */
function validateEnv(): Env {
  try {
    const env = EnvSchema.parse({
      NODE_ENV: process.env.NODE_ENV,
      EXPO_PUBLIC_STORAGE_ADAPTER: process.env.EXPO_PUBLIC_STORAGE_ADAPTER,
      EXPO_PUBLIC_NOTIFICATIONS_ADAPTER: process.env.EXPO_PUBLIC_NOTIFICATIONS_ADAPTER,
      EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
      EXPO_PUBLIC_ENABLE_ANALYTICS: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS,
      EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS: process.env.EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS,
      EXPO_PUBLIC_SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN,
    })

    // Log configuration in development (without sensitive data)
    if (env.NODE_ENV === 'development') {
      console.log('✅ Environment configuration validated')
      console.log('📋 Config:', {
        NODE_ENV: env.NODE_ENV,
        STORAGE_ADAPTER: env.EXPO_PUBLIC_STORAGE_ADAPTER,
        NOTIFICATIONS_ADAPTER: env.EXPO_PUBLIC_NOTIFICATIONS_ADAPTER,
        API_URL: env.EXPO_PUBLIC_API_URL ? '***configured***' : 'not set',
        ANALYTICS: env.EXPO_PUBLIC_ENABLE_ANALYTICS,
        PUSH_NOTIFICATIONS: env.EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS,
      })
    }

    return env
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('❌ Environment validation failed:')
      error.issues.forEach((issue) => {
        console.error(`  - ${issue.path.join('.')}: ${issue.message}`)
      })
      throw new Error(
        'Invalid environment configuration. Check .env file and ensure all required variables are set.'
      )
    }
    throw error
  }
}

// Validate and export configuration
export const env = validateEnv()

/**
 * Usage:
 *
 * import { env } from '@/lib/config'
 *
 * // Type-safe access to environment variables
 * const apiUrl = env.EXPO_PUBLIC_API_URL
 * const storageAdapter = env.EXPO_PUBLIC_STORAGE_ADAPTER
 *
 * // Feature flags
 * if (env.EXPO_PUBLIC_ENABLE_ANALYTICS) {
 *   // Initialize analytics
 * }
 */
