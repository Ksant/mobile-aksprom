# review-staged-unstaged

Review all git changes (both staged and unstaged) in the Next.js project, focusing on code quality, type safety, performance, and adherence to project conventions.

## Process

1. **Gather git status information** (parallel execution):
   - Run `git status` to see changed files
   - Run `git diff --staged` for staged changes
   - Run `git diff` for unstaged changes
   - Check for untracked files

2. **Categorize changes**:
   - Server Components vs Client Components
   - Database/Prisma changes
   - UI/shadcn components
   - State management (Zustand)
   - API routes/Server Actions
   - Configuration changes

3. **Review each category**:

   **Server/Client Components**:
   - Verify 'use client' is used appropriately
   - Check data fetching patterns
   - Ensure no client-only code in Server Components
   - Validate async component usage

   **Prisma/Database**:
   - Schema changes need migrations
   - Query optimization (avoid N+1)
   - Proper error handling
   - Transaction usage where needed

   **UI Components**:
   - shadcn/ui usage consistency
   - Tailwind class organization
   - Accessibility attributes
   - Responsive design

   **State Management**:
   - Zustand store structure
   - Selector usage for performance
   - Proper TypeScript types
   - Avoid unnecessary re-renders

   **Server Actions**:
   - Input validation with Zod
   - Error handling
   - Cache revalidation
   - Security considerations

4. **Check for common issues**:
   - Missing TypeScript types
   - Unused imports
   - Console.logs left in code
   - Missing error boundaries
   - Unhandled promises
   - Missing loading states
   - Security vulnerabilities
   - Performance problems

5. **Provide actionable feedback**:
   ```
   ## Review Summary
   
   ### 🟢 Good Practices
   - Proper Server Component usage
   - Type-safe Prisma queries
   - Good error handling
   
   ### 🔴 Issues Found
   
   1. **Missing 'use client' directive**
      File: components/SearchBar.tsx
      Line: 1
      Fix: Add 'use client' as this component uses useState
   
   2. **N+1 Query Problem**
      File: app/posts/page.tsx
      Line: 15
      Fix: Add include: { author: true } to prevent multiple queries
   
   3. **Missing Loading State**
      File: app/dashboard/page.tsx
      Fix: Create loading.tsx for better UX
   
   ### 📋 Suggestions
   - Consider memoizing expensive computations
   - Add error boundary for user-generated content
   - Implement optimistic updates for better UX
   ```

6. **Suggest improvements**:
   - Performance optimizations
   - Better error handling
   - Code organization
   - Type safety improvements
   - Accessibility enhancements

## Review Criteria

**Must Fix**:
- Type errors
- Security vulnerabilities
- Broken functionality
- Performance regressions

**Should Fix**:
- Code style violations
- Missing error handling
- Accessibility issues
- Suboptimal patterns

**Consider**:
- Refactoring opportunities
- Performance optimizations
- Better abstractions
- Documentation needs

## Output Format

Provide a structured review with:
1. Summary of changes
2. Critical issues (must fix)
3. Important issues (should fix)
4. Suggestions (nice to have)
5. Positive feedback on good practices

## Next Steps

After review:
1. Fix critical issues first
2. Address important issues
3. Consider implementing suggestions
4. Run validation: `npm run lint && npm run type-check`
5. Commit with confidence
