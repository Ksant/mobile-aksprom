# prp-spec-execute [spec-file-path]

Execute a specification PRP for Next.js transformations, following the hierarchical task structure and validation gates defined in the spec. This command manages complex migrations and refactorings systematically.

## Process

### Phase 1: Load & Analyze Spec

1. **Read the specification PRP**
   - Understand current and desired states
   - Review task hierarchy
   - Note dependencies between tasks
   - Identify validation gates

2. **Create execution plan**
   - Order tasks by dependencies
   - Group related tasks
   - Estimate time per phase
   - Identify parallelizable work

### Phase 2: Task Execution

**For each task in the hierarchy:**

1. **Pre-flight checks**
   ```bash
   # Ensure clean state
   git status
   npm run type-check
   npm run test
   ```

2. **Execute task steps**
   - Follow the exact implementation steps
   - Use TodoWrite to track progress
   - Validate after each significant change

3. **Run task validation**
   ```bash
   # Task-specific validation
   npm run type-check
   npm run test -- [affected-tests]
   npm run build
   ```

4. **Checkpoint**
   - Commit if validation passes
   - Document any deviations
   - Update remaining tasks if needed

### Phase 3: Phase Validation

After completing a phase:

```bash
# Comprehensive validation
npm run type-check
npm run lint
npm run test
npm run build
npm run test:e2e

# Performance check
npm run lighthouse

# Bundle size check
npm run analyze
```

### Phase 4: Rollback Procedures

If validation fails:

1. **Identify failure point**
   - Which task failed?
   - What validation didn't pass?
   - Is it fixable or needs rollback?

2. **Execute rollback**
   - Use git to revert to checkpoint
   - Follow rollback procedures in spec
   - Re-evaluate approach

## Execution Patterns

### Migration Pattern
```markdown
Executing: TASK-002: Migrate authentication system
  
Step 1: Install dependencies
  ✓ ADD next-auth @auth/prisma-adapter
  
Step 2: Create new auth configuration
  ✓ CREATE app/api/auth/[...nextauth]/route.ts
  ✓ CREATE lib/auth.ts
  
Step 3: Update middleware
  ✓ MODIFY middleware.ts
  
Step 4: Migrate components
  ✓ UPDATE components/auth/login-form.tsx
  ✓ UPDATE components/auth/register-form.tsx
  
Validation:
  ✓ Type check passed
  ✓ Auth tests passed
  ✓ E2E login flow works
```

### Refactoring Pattern
```markdown
Executing: TASK-003: Convert to Server Components

Step 1: Identify conversion candidates
  ✓ Found 15 components without state/effects
  
Step 2: Remove unnecessary 'use client'
  ✓ MODIFY app/components/PostList.tsx
  ✓ MODIFY app/components/UserCard.tsx
  
Step 3: Move data fetching to component
  ✓ UPDATE data fetching pattern
  ✓ REMOVE client-side fetching hooks
  
Validation:
  ✓ No hydration errors
  ✓ Performance improved (FCP: 1.2s → 0.8s)
```

## Progress Tracking

Use TodoWrite throughout execution:

```typescript
// At start of each task
TodoWrite({
  todos: [
    {
      id: "TASK-001",
      content: "Set up new Next.js 15 project structure",
      status: "in_progress",
      priority: "high"
    },
    {
      id: "TASK-001.1",
      content: "Initialize App Router",
      status: "pending",
      priority: "high"
    }
  ]
})
```

## Common Execution Scenarios

### 1. Pages to App Router Migration
```bash
# Phase 1: Setup parallel structure
TASK-001: Create app directory structure
TASK-002: Set up shared layouts

# Phase 2: Migrate routes
TASK-003: Migrate static pages
TASK-004: Migrate dynamic routes
TASK-005: Migrate API routes

# Phase 3: Migrate data fetching
TASK-006: Convert getServerSideProps to RSC
TASK-007: Convert getStaticProps to RSC

# Phase 4: Cleanup
TASK-008: Remove pages directory
TASK-009: Update imports
```

### 2. JavaScript to TypeScript
```bash
# Phase 1: Setup
TASK-001: Configure TypeScript
TASK-002: Add base type definitions

# Phase 2: Incremental migration
TASK-003: Type components (allow any)
TASK-004: Type API routes
TASK-005: Type utilities

# Phase 3: Strict mode
TASK-006: Enable strict mode
TASK-007: Fix type errors
TASK-008: Add proper types (remove any)
```

### 3. Performance Optimization
```bash
# Phase 1: Measure baseline
TASK-001: Set up performance monitoring
TASK-002: Document current metrics

# Phase 2: Quick wins
TASK-003: Implement image optimization
TASK-004: Add lazy loading
TASK-005: Optimize fonts

# Phase 3: Major optimizations
TASK-006: Convert to Server Components
TASK-007: Implement streaming
TASK-008: Add edge runtime
```

## Validation Strategy

### Level 1: Syntax & Types
```bash
npm run type-check
npm run lint
```

### Level 2: Unit Tests
```bash
npm run test
npm run test:coverage
```

### Level 3: Integration
```bash
npm run build
npm run start
# Manual smoke test
```

### Level 4: E2E Tests
```bash
npm run test:e2e
```

### Level 5: Performance
```bash
npm run lighthouse
npm run analyze:bundle
```

## Error Recovery

When a task fails:

1. **Diagnose**
   ```bash
   # Check what changed
   git status
   git diff
   
   # Check errors
   npm run type-check
   ```

2. **Fix or Rollback**
   ```bash
   # Option 1: Fix forward
   # Make corrections and re-validate
   
   # Option 2: Rollback
   git reset --hard [last-good-commit]
   ```

3. **Update Plan**
   - Document why it failed
   - Adjust subsequent tasks
   - Consider alternative approach

## Success Criteria

Spec execution is complete when:
- ✅ All tasks marked complete
- ✅ All validation gates passed
- ✅ Desired state achieved
- ✅ No regressions introduced
- ✅ Performance targets met
- ✅ Documentation updated

## Tips for Complex Specs

1. **Break down large tasks**
   - If a task takes > 2 hours, split it
   - Create subtasks with own validation

2. **Commit frequently**
   - After each successful task
   - Before risky changes
   - At phase boundaries

3. **Monitor performance**
   - Check build times
   - Watch bundle sizes
   - Monitor runtime performance

4. **Communicate progress**
   - Update stakeholders at phase boundaries
   - Document any spec deviations
   - Share metrics improvements