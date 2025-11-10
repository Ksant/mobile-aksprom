# prp-task-create [task-description]

Create a focused, task-oriented PRP for specific Next.js implementation tasks, now with consideration for Inngest background jobs.

## Process

### Phase 1: Task Scoping

**Understand the Task**:
- Parse the specific requirement
- Identify affected components (UI, Server Actions, Inngest functions)
- Determine scope boundaries
- Estimate complexity (S/M/L)

**Research Similar Patterns**:
- Search codebase for similar implementations
- Find relevant Next.js documentation
- Look for team conventions
- Identify potential gotchas

### Phase 2: Context Gathering

**Minimal but Sufficient Context**:
- Only relevant code examples
- Specific documentation links
- Direct dependencies
- Known constraints

Example:
```markdown
## Context Required
- Current implementation: `app/components/LessonCard.tsx`
- Similar pattern: `app/components/ProductCard.tsx`
- Styling system: Tailwind + shadcn/ui
- Background job: Inngest function `inngest/functions/generateAudio.ts`
```

### Phase 3: Implementation Blueprint

**Focused Blueprint**:
```markdown
## Implementation Steps

1.  **Update LessonCard Component**
    ```typescript
    // app/components/LessonCard.tsx
    - Add status indicator based on `lesson.status`
    - Implement retry button for FAILED status
    ```

2.  **Create Server Action (if initiating a new background job)**
    ```typescript
    // server/actions/lesson/retryGeneration.ts
    - Validate lesson ID
    - Trigger Inngest event `lesson.retry.requested`
    ```

3.  **Create/Modify Inngest Function (if background processing is involved)**
    ```typescript
    // inngest/functions/retryLessonGeneration.ts
    - Listen for `lesson.retry.requested` event
    - Reset lesson status to PENDING/PROCESSING
    - Re-run the generation pipeline
    ```
```

### Phase 4: Validation Strategy

**Lightweight but Thorough**:
```markdown
## Validation
1.  **Type Safety**: `npm run type-check`
2.  **Component Test**: `npm test LessonCard.test.tsx`
3.  **Visual Check**: Verify in Storybook (if applicable)
4.  **E2E Test**: `npm run test:e2e -- retry-lesson.spec.ts`
5.  **Performance**: Check bundle size didn't increase significantly
6.  **Background Job Execution**: Verify Inngest function runs correctly via `npm run inngest:dev` logs.
```

## Task PRP Structure

```markdown
# Task: [Description]

## Objective
[Single sentence describing the task]

## Context
- Affected files: [List key files]
- Dependencies: [External deps, Inngest events/functions]
- Related issues: [Links]

## Implementation
[Step-by-step blueprint]

## Validation
[Specific commands to verify]

## Definition of Done
- [ ] Implementation complete
- [ ] Tests pass
- [ ] Code reviewed
- [ ] No regressions
- [ ] **Background job logic verified (if applicable)**
```

## Examples

-   `/prp-task-create "Add loading skeleton to lesson list"`
-   `/prp-task-create "Implement retry mechanism for failed lesson generation"`
-   `/prp-task-create "Add support for new language in audio generation Inngest function"`

## Task Sizing Guide

**Small Tasks (< 2 hours)**:
- Single component changes
- Bug fixes (UI or simple Inngest function logic)
- Style updates
- Simple Server Actions

**Medium Tasks (2-4 hours)**:
- New components with tests
- API integration
- State management updates
- Performance optimizations
- **New Inngest function for a single step in a pipeline**

**Large Tasks (4+ hours)**:
- Consider using `/prp-base-create` instead
- Or break into multiple task PRPs

## Quality Patterns

### Good Task PRP:
```markdown
## Task: Add pagination to lessons list

### Context
- Current: Shows all lessons (performance issue)
- Target: 20 items per page with infinite scroll
- Reference: `app/posts/page.tsx` has similar pattern

### Implementation
1. Add pagination to Prisma query in `app/lessons/page.tsx`.
2. Implement infinite scroll hook in `components/LessonList.tsx`.
3. Add loading indicator.
4. Update tests.
```

### Poor Task PRP:
```markdown
## Task: Fix the app

### Context
- It's broken

### Implementation
- Make it work
```

## Validation Examples

```bash
# After implementation
npm run type-check      # No TypeScript errors
npm run lint           # Code style consistent
npm run test -- --watch=false  # Tests pass
npm run build          # Build succeeds

# Specific validations
npm run test -- LessonCard  # Component works
# For Inngest functions
npm run inngest:dev # Check logs for function execution
```

## Common Gotchas

Always include Next.js specific gotchas:
```markdown
## Common Gotchas
- Remember 'use client' directive for interactive components
- Server Actions need 'use server' at the top
- Dynamic imports for large client components
- Revalidate cache after mutations
- Handle loading/error states in Server Components
- **Server Actions should be thin and offload heavy work to Inngest.**
- **Inngest functions must be idempotent.**
```

## Output

Saves to: `PRPs/tasks/[task-description-slug].md`

## Quick Quality Checklist

- ✅ Single, focused objective
- ✅ Clear implementation steps
- ✅ Validation commands included
- ✅ TypeScript considerations
- ✅ Performance impact noted
- ✅ Definition of done
- ✅ Time estimate provided
- ✅ **Consideration for Inngest background jobs (if applicable)**

## When to Use

Use task PRPs for:
- Bug fixes (UI or Inngest function logic)
- Small features
- Performance improvements
- Refactoring single components
- Adding tests
- **Implementing a single step in an Inngest pipeline**

Use `/prp-base-create` for:
- New systems
- Major features
- Complex integrations
- Multi-component changes
- **Defining a new Inngest background job pipeline**

---
