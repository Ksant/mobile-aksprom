# prp-task-create [task-description]

Create a focused, task-oriented PRP for specific Next.js implementation tasks. This command generates lightweight PRPs optimized for single features, bug fixes, or well-defined changes that can be completed in one session.

## Process

### Phase 1: Task Scoping

**Understand the Task**:
- Parse the specific requirement
- Identify affected components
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
- Current implementation: `app/components/UserCard.tsx`
- Similar pattern: `app/components/ProductCard.tsx`
- Styling system: Tailwind + shadcn/ui
- State management: Zustand store at `store/userStore.ts`
```

### Phase 3: Implementation Blueprint

**Focused Blueprint**:
```markdown
## Implementation Steps

1. **Update UserCard Component**
   ```typescript
   // app/components/UserCard.tsx
   - Add loading state with Skeleton
   - Implement error boundary
   - Add optimistic update on follow action
   ```

2. **Create Server Action**
   ```typescript
   // server/actions/user/follow.ts
   - Validate user permissions
   - Update database with Prisma
   - Revalidate user list cache
   ```

3. **Update Zustand Store**
   ```typescript
   // store/userStore.ts
   - Add optimistic follow state
   - Handle rollback on error
   ```
```

### Phase 4: Validation Strategy

**Lightweight but Thorough**:
```markdown
## Validation
1. **Type Safety**: `npm run type-check`
2. **Component Test**: `npm test UserCard.test.tsx`
3. **Visual Check**: Verify in Storybook
4. **E2E Test**: `npm run test:e2e -- follow-user.spec.ts`
5. **Performance**: Check bundle size didn't increase significantly
```

## Task PRP Structure

```markdown
# Task: [Description]

## Objective
[Single sentence describing the task]

## Context
- Affected files: [List key files]
- Dependencies: [External deps]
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
```

## Examples

- `/prp-task-create "Add loading skeleton to user list"`
- `/prp-task-create "Fix hydration error on product page"`
- `/prp-task-create "Implement dark mode toggle"`
- `/prp-task-create "Add rate limiting to API route"`

## Task Sizing Guide

**Small Tasks (< 2 hours)**:
- Single component changes
- Bug fixes
- Style updates
- Simple API endpoints

**Medium Tasks (2-4 hours)**:
- New components with tests
- API integration
- State management updates
- Performance optimizations

**Large Tasks (4+ hours)**:
- Consider using `/prp-base-create` instead
- Or break into multiple task PRPs

## Quality Patterns

### Good Task PRP:
```markdown
## Task: Add pagination to products list

### Context
- Current: Shows all products (performance issue)
- Target: 20 items per page with infinite scroll
- Reference: `app/posts/page.tsx` has similar pattern

### Implementation
1. Add pagination to Prisma query
2. Implement infinite scroll hook
3. Add loading indicator
4. Update tests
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
npm run test -- UserCard  # Component works
curl http://localhost:3000/api/users  # API responds
```

## Gotchas Section

Always include Next.js specific gotchas:
```markdown
## Common Gotchas
- Remember 'use client' directive for interactive components
- Server Actions need 'use server' at the top
- Dynamic imports for large client components
- Revalidate cache after mutations
- Handle loading/error states in Server Components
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

## When to Use

Use task PRPs for:
- Bug fixes
- Small features
- Performance improvements
- Refactoring single components
- Adding tests

Use `/prp-base-create` for:
- New systems
- Major features
- Complex integrations
- Multi-component changes