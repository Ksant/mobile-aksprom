# prp-base-execute [prp-file-path]

Execute a Product Requirement Prompt (PRP) to implement a Next.js feature with validation loops. This command follows a structured process to ensure production-ready implementation on the first pass.

## Process

### Phase 1: Load & Understand

1. **Read the PRP thoroughly**
   - Understand the goal and requirements
   - Review all context and documentation
   - Note the validation gates
   - Identify Server vs Client components

2. **Prime with project context**
   - Current Prisma schema
   - Existing component patterns
   - Zustand store structure
   - shadcn/ui usage conventions

### Phase 2: ULTRATHINK & Plan

Use advanced planning to:
- Break down the implementation into todos
- Identify dependencies between tasks
- Plan parallel execution where possible
- Consider edge cases upfront

Create detailed todos:
```
1. Update Prisma schema and generate migration
2. Create base route structure with layouts
3. Implement Server Components for data fetching
4. Add Client Components for interactivity
5. Create Server Actions for mutations
6. Add Zustand store for client state
7. Implement UI with shadcn components
8. Add loading and error states
9. Write tests
10. Run all validation gates
```

### Phase 3: Execute Implementation

**Database Layer**:
```bash
# Update schema
# Generate migration
npm run prisma:migrate -- --name feature_name
# Generate types
npm run prisma:generate
```

**Server Components**:
```typescript
// Data fetching in page.tsx
const data = await prisma.model.findMany({
  include: { relations: true }
})
```

**Client Components**:
```typescript
'use client'
// Only when interactivity needed
// Use Server Actions for mutations
```

**UI Implementation**:
- Use shadcn/ui components
- Follow Tailwind conventions
- Ensure responsive design
- Add proper aria-labels

### Phase 4: Validation Loop

Run each validation level and fix issues:

**Level 1 - Syntax & Types**:
```bash
npm run type-check
npm run lint
```

**Level 2 - Unit Tests**:
```bash
npm test
```

**Level 3 - Integration**:
```bash
npm run build
npm run start
# Test the feature manually
```

**Level 4 - E2E Tests**:
```bash
npm run test:e2e
```

**Level 5 - Performance**:
```bash
npm run lighthouse
```

### Phase 5: Completion Checklist

- [ ] All todos marked complete
- [ ] All validation gates passing
- [ ] No TypeScript errors
- [ ] Tests written and passing
- [ ] Performance targets met
- [ ] Accessibility verified
- [ ] Code follows conventions

## Error Recovery

If validation fails:
1. Read error messages carefully
2. Fix the root cause, not symptoms
3. Re-run the validation gate
4. Update implementation if needed

Common issues:
- Missing 'use client' directive
- Incorrect async component usage
- Prisma relation errors
- Type mismatches
- Missing environment variables

## Examples

- `/prp-base-execute PRPs/user-authentication.md`
- `/prp-base-execute PRPs/dashboard-feature.md`
- `/prp-base-execute PRPs/api-integration.md`

## Success Metrics

A successful execution:
- Completes all tasks in the PRP
- Passes all validation gates
- Delivers working feature
- Maintains code quality
- Achieves performance targets

## Tips

1. Don't skip validation gates
2. Test Server Actions thoroughly
3. Verify Prisma queries are optimized
4. Check component rendering performance
5. Ensure proper error boundaries
6. Validate accessibility with tools
