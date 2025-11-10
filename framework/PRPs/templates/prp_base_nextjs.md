# PRP: [Feature Name]

## Goal
[Clear, specific description of what needs to be built - 2-3 sentences max]

## Why
[Business value and user impact - why this matters]

## Requirements

### Functional Requirements
- [ ] [User-facing requirement 1]
- [ ] [User-facing requirement 2]
- [ ] [User-facing requirement 3]

### Technical Requirements
- [ ] Server Components for [specify what]
- [ ] Client Components for [specify interactions]
- [ ] Database schema for [data models]
- [ ] Server Actions for [initiating Inngest jobs]
- [ ] **Inngest background functions for [heavy processing]**
- [ ] Performance: [Target for UI responsiveness and background job completion]

### UI/UX Requirements
- [ ] Responsive design (mobile-first)
- [ ] Loading states for all async operations (especially for background job status)
- [ ] Error states with user-friendly messages
- [ ] Empty states where applicable
- [ ] [Specific UI components from shadcn/ui]

## Context

### Next.js App Router Patterns
```typescript
// Server Component (default)
// app/feature/page.tsx
export default async function FeaturePage() {
  const data = await prisma.model.findMany() // Example: Fetching lesson data
  return <FeatureList items={data} />
}

// Client Component (only when needed)
// components/feature/interactive-part.tsx
'use client'
export function InteractivePart() {
  const [state, setState] = useState()
  // Interactive logic
}
```

### Prisma Schema
```prisma
model Feature { // Example model, replace with relevant models
  id          String   @id @default(cuid())
  name        String
  description String?  @db.Text
  lessonId    String
  lesson      Lesson   @relation(fields: [lessonId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  @@index([lessonId])
}
```

### Server Actions Pattern (Triggering Inngest)
```typescript
'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { inngest } from '@/inngest/client'

const schema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  lessonId: z.string(),
})

export async function createFeature(formData: FormData) {
  const validated = schema.parse(Object.fromEntries(formData))
  
  // Create initial record in DB
  const feature = await prisma.feature.create({
    data: validated
  })
  
  // Trigger Inngest background job
  await inngest.send({
    name: 'feature.creation.requested',
    data: { featureId: feature.id, ...validated }
  })

  revalidatePath('/features')
  return { success: true, data: feature }
}
```

### Inngest Background Function Pattern
```typescript
// inngest/functions/processFeature.ts
import { inngest } from '@/inngest/client'
import { prisma } from '@/lib/prisma'

export const processFeature = inngest.createFunction(
  { id: 'process-feature' },
  { event: 'feature.creation.requested' },
  async ({ event, step }) => {
    const { featureId, name, description } = event.data

    // Update status in DB
    await prisma.feature.update({
      where: { id: featureId },
      data: { status: 'PROCESSING' },
    })

    // Perform heavy computation
    const result = await step.run('generate-complex-data', async () => {
      // Simulate long-running task
      await new Promise(resolve => setTimeout(resolve, 5000))
      return `Processed data for ${name}`
    })

    // Update DB with results and final status
    await prisma.feature.update({
      where: { id: featureId },
      data: { status: 'COMPLETED', processedData: result },
    })

    return { event, body: 'Feature processed successfully' }
  }
)
```

### Zustand Store Pattern
```typescript
interface FeatureStore {
  features: Feature[]
  isLoading: boolean
  addFeature: (feature: Feature) => void
  setLoading: (loading: boolean) => void
}

export const useFeatureStore = create<FeatureStore>()((set) => ({
  features: [],
  isLoading: false,
  addFeature: (feature) => set((state) => ({ 
    features: [...state.features, feature] 
  })),
  setLoading: (isLoading) => set({ isLoading }),
}))
```

### shadcn/ui Components
- [Link to specific shadcn/ui components]
- [Examples of usage in similar features]
- [Customization requirements]

### Documentation References
- [Next.js App Router](https://nextjs.org/docs/app)
- [Prisma Relations](https://www.prisma.io/docs/concepts/components/prisma-schema/relations)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions)
- [Inngest Documentation](https://www.inngest.com/docs)
- [shadcn/ui [Component]](https://ui.shadcn.com/docs/components/[component])

### Known Gotchas
- Don't use hooks in Server Components
- Always await params and searchParams in Next.js 15
- Use `revalidatePath` after mutations
- Prisma counts are slow, use aggregations
- Form actions need proper error boundaries
- **Long-running tasks must be offloaded to Inngest functions.**

## Implementation Blueprint

### Task 1: Database Setup
```bash
# Update schema (if needed)
# prisma/schema.prisma - add/modify models

# Generate migration
npm run prisma:migrate -- --name add_feature_model

# Generate types
npm run prisma:generate
```

### Task 2: Create Route Structure
```
app/
└── features/
    ├── page.tsx           # List page (Server Component)
    ├── [id]/
    │   ├── page.tsx      # Detail page
    │   └── status/
    │       └── page.tsx  # Status page for background job
    ├── new/
    │   └── page.tsx      # Create page
    ├── layout.tsx        # Shared layout
    ├── loading.tsx       # Loading state
    └── error.tsx         # Error boundary
```

### Task 3: Implement Server Actions (Triggering Inngest)
```typescript
// server/actions/features/index.ts
'use server'

export async function createFeature(formData: FormData) { /* ... trigger Inngest ... */ }
export async function updateFeature(id: string, formData: FormData) { /* ... trigger Inngest ... */ }
export async function deleteFeature(id: string) { /* ... trigger Inngest ... */ }
```

### Task 4: Create Inngest Background Functions
```typescript
// inngest/functions/processFeature.ts
// Use /inngest-function-create command to generate skeleton
// Implement the heavy processing logic here
```

### Task 5: Implement Client Components
```typescript
// Only for interactive parts
'use client'

import { useActionState } from 'react'
import { createFeature } from '@/server/actions/features'

export function CreateFeatureForm() {
  const [state, formAction] = useActionState(createFeature, initialState)
  // Form implementation
}
```

### Task 6: Add UI Components
- Use shadcn/ui Card for feature items
- Use Form components for input
- Add Toast for notifications
- Implement Dialog for confirmations
- **Display real-time status updates for background jobs.**

### Task 7: State Management
```typescript
// If client state needed
// lib/stores/feature-store.ts
```

### Task 8: Add Tests
```bash
// Unit tests for utilities
// Component tests for interactions
// E2E tests for user flows
// Inngest function tests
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

- [ ] All TypeScript errors resolved
- [ ] No ESLint warnings
- [ ] All tests passing
- [ ] Build succeeds
- [ ] Lighthouse scores meet targets
- [ ] Responsive on all breakpoints
- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Error states handled gracefully
- [ ] Loading states implemented
- [ ] Data properly validated
- [ ] Performance optimized
- [ ] Code follows project conventions
- [ ] **Background jobs are reliably triggered and processed by Inngest.**
- [ ] **UI updates correctly reflect background job status.**

## Troubleshooting Guide

### Common Issues

1.  **"Cannot use hooks in Server Component"**
    - Add 'use client' directive
    - Or move logic to Client Component

2.  **"Prisma Client not generated"**
    - Run: `npm run prisma:generate`

3.  **"Type error with async components"**
    - Ensure proper async/await usage
    - Check Next.js 15 patterns

4.  **"Hydration mismatch"**
    - Check for browser-only code in SSR
    - Use useEffect for client-only logic

5.  **"Server Action not working"**
    - Ensure 'use server' directive
    - Check form action binding
    - Verify error handling
    - **Ensure Inngest Dev Server is running if it's triggering a background job.**

6.  **"Inngest function not triggering/failing"**
    - Check Inngest Dev Server logs (`npm run inngest:dev`).
    - Verify event name and data match the function definition.
    - Check for unhandled errors within the Inngest function.

### Performance Tips
- Use Server Components by default
- Implement proper caching strategies
- Optimize Prisma queries with select/include
- Use dynamic imports for large components
- Implement virtual scrolling for long lists
- **Crucially, offload all heavy computation to Inngest background jobs.**

### Security Considerations
- Validate all inputs with Zod
- Use Prisma parameterized queries
- Add rate limiting to Server Actions (for public-facing endpoints)
- Sanitize user-generated content
- **Ensure Inngest keys are secure and functions are properly authenticated.**
