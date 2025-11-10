# prp-task-execute [task-file-path]

Execute a task-oriented PRP for focused Next.js implementation, now with explicit steps for Inngest background jobs.

## Process

### Phase 1: Task Loading

1.  **Read task PRP**
    - Understand objective
    - Review implementation steps
    - Note validation requirements
    - Check time estimate

2.  **Verify prerequisites**
    ```bash
    # Clean working directory
    git status
    
    # Dependencies installed
    npm list [required-packages]
    
    # Tests passing
    npm run test
    
    # Inngest Dev Server running (if background jobs are involved)
    npm run inngest:dev
    ```

### Phase 2: Rapid Implementation

**Execute implementation steps sequentially:**

```typescript
// Example: Add loading skeleton to lesson list

// Step 1: Create skeleton component
// components/ui/lesson-list-skeleton.tsx
export function LessonListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-20 w-full" />
      ))}
    </div>
  )
}

// Step 2: Update LessonList to show skeleton
// app/lessons/page.tsx
import { Suspense } from 'react'
import { LessonListSkeleton } from '@/components/ui/lesson-list-skeleton'

export default function LessonsPage() {
  return (
    <Suspense fallback={<LessonListSkeleton />}>
      <LessonList />
    </Suspense>
  )
}

// Step 3: Validate
// ✓ npm run type-check
// ✓ Visual check in browser
// ✓ Loading state appears correctly
```

### Phase 3: Quick Validation

Run validation commands from the task PRP:

```bash
# Type safety
npm run type-check

# Linting
npm run lint

# Specific tests
npm test LessonList

# Build check
npm run build

# Manual verification
# - Check feature works
# - No visual regressions
# - Performance unchanged
# - **If background jobs are involved, trigger them and check Inngest Dev Server logs.**
```

### Phase 4: Completion

1.  **Verify definition of done**
    - [ ] Implementation complete
    - [ ] Tests pass
    - [ ] No regressions
    - [ ] Code follows patterns
    - [ ] **Background job logic verified (if applicable)**

2.  **Clean up**
    ```bash
    # Remove debug code
    # Update relevant docs
    # Commit changes
    ```

## Task Execution Patterns

### Bug Fix Pattern
```markdown
Task: Fix hydration error on product page

1. Reproduce the issue
   - Visit /products/[id]
   - Check console for hydration errors

2. Identify cause
   - Found: Date object causing mismatch
   
3. Apply fix
   - Format dates consistently
   - Use dateString instead of Date object

4. Verify fix
   - No console errors
   - Page renders correctly
   - Tests still pass
```

### Feature Addition Pattern
```markdown
Task: Add dark mode toggle

1. Add theme provider
   - Wrap app with ThemeProvider
   - Set up theme context

2. Create toggle component
   - Use shadcn Switch
   - Connect to theme context

3. Persist preference
   - Save to localStorage
   - Read on mount

4. Test thoroughly
   - Toggle works
   - Preference persists
   - No flash of wrong theme
```

### Performance Fix Pattern
```markdown
Task: Optimize image loading

1. Identify slow images
   - Run Lighthouse
   - Find unoptimized images

2. Implement next/image
   - Replace img tags
   - Add proper sizes
   - Use blur placeholder

3. Verify improvement
   - Re-run Lighthouse
   - Check Core Web Vitals
   - Ensure images look correct
```

## Common Task Types

### 1. Component Updates
```bash
# Before
✓ Component renders
✓ Tests pass

# Execute
- Update component logic
- Modify styles
- Update tests

# After
✓ New behavior works
✓ Tests updated and passing
✓ No regressions
```

### 2. API Integration (for external services or webhooks)
```bash
# Before
✓ API endpoint documented
✓ Types defined

# Execute
- Create API client function
- Add error handling
- Integrate with UI

# After
✓ Data fetches correctly
✓ Errors handled gracefully
✓ Loading states work
```

### 3. State Management
```bash
# Before
✓ State requirements clear
✓ Zustand store exists

# Execute
- Add new state slice
- Create actions
- Connect to components

# After
✓ State updates correctly
✓ No unnecessary re-renders
✓ Persists if needed
```

### 4. Inngest Function Implementation
```bash
# Before
✓ Inngest event defined
✓ Input/output schemas clear

# Execute
- Use /inngest-function-create to generate skeleton
- Implement core logic (e.g., LLM call, image generation)
- Update DB status
- Send next event in pipeline

# After
✓ Function executes successfully in Inngest Dev Server
✓ DB status updated correctly
✓ Next event triggered (if applicable)
```

## Validation Shortcuts

For different task types:

### Style/UI Tasks
```bash
# Visual regression check
npm run storybook
# Manual browser testing
# Responsive design check
```

### Logic/Data Tasks
```bash
# Unit tests
npm test -- --watch
# Integration tests
npm run test:integration
```

### Performance Tasks
```bash
# Bundle analysis
npm run analyze
# Lighthouse CI
npm run lighthouse
```

### Inngest Tasks
```bash
# Start Inngest Dev Server
npm run inngest:dev
# Trigger event manually or via UI
# Check Inngest dashboard for execution details
```

## Quick Fixes Checklist

Before marking complete:

- [ ] **TypeScript**: No type errors
- [ ] **Linting**: No warnings
- [ ] **Tests**: All passing
- [ ] **Build**: Succeeds without errors
- [ ] **Runtime**: No console errors
- [ ] **Performance**: No degradation
- [ ] **Accessibility**: No new issues
- [ ] **Mobile**: Works on small screens
- [ ] **Background Jobs**: If applicable, verify successful execution in Inngest.

## Time Management

### 15-minute tasks
- Fix typos
- Update styles
- Add loading states
- Simple prop additions

### 30-minute tasks
- Add new UI components
- Simple API integrations
- Basic form validations
- Error message improvements

### 1-hour tasks
- Complex component logic
- State management updates
- API error handling
- Performance optimizations
- **Simple Inngest function implementation**

### 2-hour tasks
- New feature components
- Database schema changes
- Complex integrations
- Major refactoring
- **Multi-step Inngest pipeline implementation**

## Troubleshooting

### Task taking too long?
1. Check if scope expanded
2. Consider breaking into subtasks
3. Flag blockers for later
4. Focus on MVP solution

### Tests failing?
1. Run specific test file
2. Check recent changes
3. Update test expectations
4. Add missing test cases

### Build errors?
1. Clear cache: `rm -rf .next`
2. Reinstall deps: `rm -rf node_modules && npm install`
3. Check for circular imports
4. Verify environment variables

### Inngest function not triggering/failing?
1. Check Inngest Dev Server logs (`npm run inngest:dev`).
2. Verify event name and data match the function definition.
3. Check for unhandled errors within the Inngest function.
4. Ensure the Inngest API route is correctly configured in `app/api/inngest/route.ts`.

## Success Metrics

Task execution succeeds when:
- ✅ Objective achieved
- ✅ All validations pass
- ✅ Within time estimate
- ✅ Code quality maintained
- ✅ No new tech debt
- ✅ User experience improved
- ✅ **Background jobs (if applicable) execute reliably and update UI status.**

---
