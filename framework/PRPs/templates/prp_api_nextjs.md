# PRP: [API Feature] Server Actions & API Routes (with Inngest Integration)

## Goal
Implement [specific API functionality] using Next.js Server Actions for initiating Inngest background jobs and API routes for external integrations, with proper validation, error handling, and type safety.

## Why
[Business value - data consistency, performance, security benefits, especially for long-running tasks offloaded to Inngest]

## Requirements

### Functional Requirements
- [ ] CRUD operations for [resource] (where applicable, often initiated via Server Actions)
- [ ] Input validation with Zod
- [ ] Error handling with meaningful messages
- [ ] Optimistic updates support (for UI responsiveness)
- [ ] Rate limiting for public endpoints
- [ ] Audit logging for sensitive operations
- [ ] **Initiation of Inngest background jobs for heavy processing**

### Technical Requirements
- [ ] Server Actions for form mutations (triggering Inngest events)
- [ ] API routes for external access (e.g., webhooks, public data)
- [ ] Prisma transactions where needed
- [ ] Proper cache invalidation
- [ ] Type-safe responses
- [ ] Security headers
- [ ] **Inngest integration for asynchronous task execution**

### Performance Requirements
- [ ] UI responsiveness: immediate feedback to user after initiating a task.
- [ ] Background job completion: [Target time for Inngest functions to complete].
- [ ] Efficient database queries
- [ ] Proper indexing
- [ ] Connection pooling
- [ ] Edge runtime where applicable

## Context

### Server Actions Pattern (Triggering Inngest)
```typescript
// server/actions/resource/create.ts
'use server'

import { z } from 'zod'
import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { inngest } from '@/inngest/client'

// Input validation schema
const createResourceSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  lessonId: z.string(), // Example: associating with a lesson
})

export async function createResource(formData: FormData) {
  try {
    // Parse and validate input
    const rawData = Object.fromEntries(formData)
    const validatedData = createResourceSchema.parse(rawData)

    // Create initial record in DB (e.g., with PENDING status)
    const resource = await prisma.resource.create({
      data: {
        ...validatedData,
        status: 'PENDING', // Initial status
      },
    })

    // Trigger Inngest background job
    await inngest.send({
      name: 'resource.creation.requested',
      data: { resourceId: resource.id, ...validatedData },
    })

    // Invalidate cache for immediate UI update (e.g., showing PENDING status)
    revalidatePath('/resources')
    revalidateTag('resources')

    return {
      success: true,
      data: resource,
    }
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'Validation failed',
        fieldErrors: error.flatten().fieldErrors,
      }
    }

    // Log unexpected errors
    console.error('Create resource error:', error)
    
    return {
      success: false,
      error: 'Failed to create resource',
    }
  }
}
```

### Inngest Background Function Pattern (for heavy processing)
```typescript
// inngest/functions/processResource.ts
import { inngest } from '@/inngest/client'
import { prisma } from '@/lib/prisma'

export const processResource = inngest.createFunction(
  { id: 'process-resource' },
  { event: 'resource.creation.requested' },
  async ({ event, step }) => {
    const { resourceId, name } = event.data

    // Update status to PROCESSING
    await prisma.resource.update({
      where: { id: resourceId },
      data: { status: 'PROCESSING' },
    })

    // Perform heavy computation (e.g., AI generation, file processing)
    const processedData = await step.run('generate-content', async () => {
      // Simulate long-running task
      await new Promise(resolve => setTimeout(resolve, 10000))
      return `Generated content for ${name}`
    })

    // Update DB with results and final status
    await prisma.resource.update({
      where: { id: resourceId },
      data: { status: 'COMPLETED', processedContent: processedData },
    })

    return { event, body: 'Resource processed successfully' }
  }
)
```

### API Route Pattern (for external access, e.g., webhooks)
```typescript
// app/api/resources/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { rateLimiter } from '@/lib/rate-limit' // If still needed for public endpoints

const querySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    // Rate limiting (if applicable)
    const identifier = request.ip ?? 'anonymous'
    const { success } = await rateLimiter.limit(identifier)
    
    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      )
    }

    // Parse query parameters
    const url = new URL(request.url)
    const rawParams = Object.fromEntries(url.searchParams)
    const params = querySchema.parse(rawParams)

    // Build query
    const where = {
      ...(params.search && {
        OR: [
          { name: { contains: params.search, mode: 'insensitive' } },
          { description: { contains: params.search, mode: 'insensitive' } },
        ],
      }),
    }

    // Execute query with pagination
    const [resources, total] = await prisma.$transaction([
      prisma.resource.findMany({
        where,
        skip: (params.page - 1) * params.limit,
        take: params.limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          description: true,
          status: true, // Include status for external consumers
          createdAt: true,
        },
      }),
      prisma.resource.count({ where }),
    ])

    // Return paginated response
    return NextResponse.json({
      data: resources,
      pagination: {
        page: params.page,
        limit: params.limit,
        total,
        totalPages: Math.ceil(total / params.limit),
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid parameters', details: error.flatten() },
        { status: 400 }
      )
    }

    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST for external API (e.g., webhooks to trigger Inngest events)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // Validate incoming webhook payload
    const webhookSchema = z.object({
      eventType: z.string(),
      payload: z.record(z.unknown()),
    })
    const validatedBody = webhookSchema.parse(body)

    // Send event to Inngest
    await inngest.send({
      name: `webhook.${validatedBody.eventType}`,
      data: validatedBody.payload,
    })

    return NextResponse.json({ success: true, message: 'Event received and sent to Inngest' }, { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid webhook payload', details: error.flatten() },
        { status: 400 }
      )
    }
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
```

### Form Component with Server Action (Initiating Inngest)
```typescript
'use client'

import { useActionState } from 'react'
import { useRouter } from 'next/navigation'
import { createResource } from '@/server/actions/resources'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'

export function CreateResourceForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [state, formAction, isPending] = useActionState(
    createResource,
    { success: false }
  )

  // Handle successful submission
  React.useEffect(() => {
    if (state.success && state.data) {
      toast({
        title: 'Task Initiated',
        description: `Resource ${state.data.name} creation started in background. Status: ${state.data.status}`,
      })
      router.push(`/resources/${state.data.id}`)
    } else if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      })
    }
  }, [state, router, toast])

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Input
          name="name"
          placeholder="Resource name"
          required
          aria-invalid={!!state.fieldErrors?.name}
          aria-describedby="name-error"
        />
        {state.fieldErrors?.name && (
          <p id="name-error" className="text-sm text-destructive mt-1">
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isPending}>
        {isPending ? 'Initiating...' : 'Create Resource'}
      </Button>
    </form>
  )
}
```

### Optimistic Updates Pattern
```typescript
'use client'

import { useOptimistic } from 'react'

export function ResourceList({ resources }: { resources: Resource[] }) {
  const [optimisticResources, addOptimisticResource] = useOptimistic(
    resources,
    (state, newResource: Resource) => [...state, newResource] // Add new resource optimistically
  )

  async function handleCreate(formData: FormData) {
    const tempResource = {
      id: `temp-${Date.now()}`,
      name: formData.get('name') as string,
      status: 'PENDING', // Optimistically show pending status
      createdAt: new Date(),
      // ... other temporary data
    }

    addOptimisticResource(tempResource)
    await createResource(formData) // Call Server Action which triggers Inngest
  }

  return (
    <div>
      {optimisticResources.map((resource) => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          isOptimistic={resource.id.startsWith('temp-')}
        />
      ))}
    </div>
  )
}
```

### Rate Limiting Implementation
```typescript
// lib/rate-limit.ts
// Still relevant for public-facing API routes if you have them
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export const rateLimiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
  analytics: true,
})
```

## Implementation Blueprint

### Task 1: Define Types
```typescript
// types/actions.ts (if needed for consistent action return types)
export type ActionResult<T = void> = 
  | { success: true; data?: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> }
```

### Task 2: Create Server Actions (Initiating Inngest)
```bash
mkdir -p server/actions/resources
touch server/actions/resources/{create,update,delete}.ts
# These actions will primarily validate input and send Inngest events
```

### Task 3: Implement Inngest Background Functions
```bash
mkdir -p inngest/functions
# Use /inngest-function-create command to generate skeletons for:
# - processResource.ts (for heavy processing)
# - generateAudio.ts
# - generateVideo.ts
# - etc.
```

### Task 4: Add API Routes (for external integrations/webhooks)
```bash
mkdir -p app/api/resources
touch app/api/resources/route.ts
touch app/api/resources/[id]/route.ts
# These routes will handle external requests and can also trigger Inngest events
```

### Task 5: Implement Forms (Initiating Server Actions)
- Create form with validation
- Edit form with prefilled data
- Delete confirmation dialog
- Bulk action UI

### Task 6: Add Optimistic UI
- Optimistic creates
- Optimistic updates
- Optimistic deletes
- Rollback on error

### Task 7: Security Implementation
- Input sanitization
- SQL injection prevention (Prisma handles)
- XSS prevention
- Rate limiting (for public-facing API routes)
- **Inngest security (secure keys, proper authentication for webhooks)**

### Task 8: Testing
```typescript
// server/actions/__tests__/resources.test.ts
describe('Resource Actions', () => {
  it('initiates resource creation with valid data', async () => {
    const formData = new FormData()
    formData.set('name', 'Test Resource')
    formData.set('lessonId', 'some-lesson-id')
    
    // Mock Inngest.send to prevent actual event sending during test
    const inngestSendSpy = vi.spyOn(inngest, 'send').mockResolvedValue(undefined)

    const result = await createResource(formData)
    expect(result.success).toBe(true)
    expect(inngestSendSpy).toHaveBeenCalledWith({
      name: 'resource.creation.requested',
      data: expect.any(Object),
    })
    inngestSendSpy.mockRestore()
  })
})

// inngest/functions/__tests__/processResource.test.ts
describe('processResource Inngest Function', () => {
  it('processes resource and updates status', async () => {
    // Mock Prisma and step.run
    const mockPrismaUpdate = vi.fn().mockResolvedValue({})
    vi.mock('@/lib/prisma', () => ({ prisma: { resource: { update: mockPrismaUpdate } } }))
    const mockStepRun = vi.fn().mockResolvedValue('processed content')

    const event = { data: { resourceId: 'test-id', name: 'Test Resource' } }
    const result = await processResource({ event, step: { run: mockStepRun } })

    expect(mockPrismaUpdate).toHaveBeenCalledWith({
      where: { id: 'test-id' },
      data: { status: 'PROCESSING' },
    })
    expect(mockStepRun).toHaveBeenCalledWith('generate-content', expect.any(Function))
    expect(mockPrismaUpdate).toHaveBeenCalledWith({
      where: { id: 'test-id' },
      data: { status: 'COMPLETED', processedContent: 'processed content' },
    })
    expect(result.body).toBe('Resource processed successfully')
  })
})
```

## Validation Loop

### Level 1: Syntax & Types
```bash
npm run type-check
npm run lint
```

### Level 2: Unit Tests
```bash
npm test
```

### Level 3: Build
```bash
npm run build
```

### Level 4: E2E Tests
```bash
npm run test:e2e
```

### Level 5: Performance
```bash
npm run lighthouse
# Target scores:
# - Performance: > 90
# - Accessibility: 100
# - Best Practices: 100
# - SEO: 100
```

## Success Checklist

- [ ] All CRUD operations work (where applicable, initiated via Server Actions)
- [ ] Validation prevents bad data
- [ ] Errors are handled gracefully
- [ ] Rate limiting is effective (for public-facing API routes)
- [ ] Audit logs are created
- [ ] Cache is invalidated properly
- [ ] Optimistic updates work
- [ ] Types are fully covered
- [ ] Tests pass
- [ ] Security best practices followed
- [ ] Performance targets met
- [ ] **Inngest background jobs are reliably triggered and processed.**
- [ ] **UI updates correctly reflect background job status.**

## Common Issues & Solutions

### Transaction Deadlocks
```typescript
// Use shorter transactions
// Order operations consistently
// Use SELECT ... FOR UPDATE sparingly
```

### Cache Invalidation
```typescript
// Be specific with paths
revalidatePath('/resources')
revalidatePath(`/resources/${id}`)

// Use tags for groups
revalidateTag('resources')
```

### Type Safety
```typescript
// Use Prisma generated types
import type { Resource } from '@prisma/client'

// Create action-specific types
type CreateResourceInput = z.infer<typeof createResourceSchema>
```

### Inngest Function Debugging
- Check Inngest Dev Server logs (`npm run inngest:dev`).
- Verify event name and data match the function definition.
- Check for unhandled errors within the Inngest function.

---
