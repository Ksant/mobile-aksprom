# debug-RCA [issue-description]

Perform systematic debugging and Root Cause Analysis (RCA) for issues in Next.js applications. This command guides through a methodical approach to identify, diagnose, and fix bugs with proper documentation.

## Process

### Phase 1: Issue Reproduction

1. **Gather Information**
   ```markdown
   ## Issue Details
   - Description: [What's happening]
   - Expected: [What should happen]
   - Actual: [What actually happens]
   - Environment: [Dev/Staging/Prod]
   - Browser/Device: [Chrome, Safari, Mobile]
   - User Impact: [Critical/High/Medium/Low]
   ```

2. **Reproduce Locally**
   ```bash
   # Get to same state
   git checkout [branch/commit]
   npm install
   
   # Set up data
   npx prisma migrate reset
   npm run prisma:seed
   
   # Start with same env
   cp .env.[environment] .env.local
   npm run dev
   ```

3. **Document Reproduction Steps**
   ```markdown
   ## Steps to Reproduce
   1. Navigate to /dashboard
   2. Click "Create New"
   3. Fill form and submit
   4. Observe error in console
   
   ## Success Rate
   - Reproducible: 100% (always/sometimes/rarely)
   ```

### Phase 2: Initial Investigation

1. **Check Error Messages**
   ```typescript
   // Browser Console
   - JavaScript errors
   - Network failures  
   - Hydration mismatches
   
   // Server Logs
   - API errors
   - Database errors
   - Build warnings
   ```

2. **Identify Error Category**
   - **Hydration Error**: Server/Client mismatch
   - **Type Error**: TypeScript or runtime type issue
   - **Network Error**: API or fetch failure
   - **State Error**: Zustand or React state issue
   - **Build Error**: Compilation or deployment issue

3. **Narrow Down Scope**
   ```bash
   # Git bisect to find breaking commit
   git bisect start
   git bisect bad HEAD
   git bisect good [last-known-good]
   
   # Or check recent changes
   git log --oneline -20
   git diff [commit]
   ```

### Phase 3: Deep Debugging

#### For Hydration Errors
```typescript
// Common causes in Next.js
1. Date objects: new Date() → format consistently
2. Random values: Math.random() → use seed or useEffect
3. Browser APIs: window.* → check typeof window
4. Conditional rendering based on client state

// Debug approach
suppressHydrationWarning={true} // Temporary to isolate
console.log('Server:', typeof window === 'undefined')
```

#### For Type Errors
```bash
# Check types
npm run type-check

# Find any types
grep -r "any" --include="*.ts" --include="*.tsx" .

# Validate schemas
# Check Zod schemas match actual data
```

#### For API/Network Errors
```typescript
// Add detailed logging
console.log('Request:', { 
  url, 
  method, 
  headers, 
  body 
})

// Check network tab
- Status codes
- Response body
- CORS headers
- Rate limiting

// Server Action debugging
'use server'
console.log('Server Action called:', { formData })
```

#### For State Management
```typescript
// Zustand debugging
import { devtools } from 'zustand/middleware'

// Add to store
const useStore = create()(
  devtools(
    (set) => ({
      // store
    }),
    { name: 'DebugStore' }
  )
)

// Check Redux DevTools
```

### Phase 4: Root Cause Analysis

1. **5 Whys Technique**
   ```markdown
   Problem: User profile doesn't load
   
   Why 1: API returns 500 error
   Why 2: Database query fails
   Why 3: Missing index on user_id
   Why 4: Recent migration didn't include index
   Why 5: Migration review process missed it
   
   Root Cause: Missing database index
   ```

2. **Timeline Analysis**
   ```markdown
   ## Event Timeline
   - Day -7: Feature deployed
   - Day -3: First user report
   - Day -1: Spike in errors
   - Day 0: Critical issue
   
   ## What Changed
   - New deployment
   - Database migration
   - Traffic increase
   - External API change
   ```

3. **Impact Assessment**
   ```markdown
   ## Impact
   - Users Affected: 1,250 (25%)
   - Features Broken: Profile, Settings
   - Revenue Impact: $X lost
   - Duration: 3 hours
   ```

### Phase 5: Fix Implementation

1. **Develop Fix**
   ```typescript
   // Document the fix
   // Before: Problematic code
   const date = new Date() // Causes hydration error
   
   // After: Fixed code
   const [date, setDate] = useState<Date>()
   useEffect(() => {
     setDate(new Date())
   }, [])
   ```

2. **Test Fix**
   ```bash
   # Unit test for specific case
   npm test -- profile.test.ts
   
   # E2E test for user flow
   npm run test:e2e -- profile.spec.ts
   
   # Manual testing
   - Original reproduction steps
   - Edge cases
   - Different environments
   ```

3. **Verify No Regressions**
   ```bash
   # Full test suite
   npm test
   npm run test:e2e
   
   # Performance check
   npm run lighthouse
   
   # Build verification
   npm run build
   ```

### Phase 6: Documentation

Create RCA document:

```markdown
# RCA: [Issue Title]

## Summary
Brief description of the issue and fix.

## Timeline
- Detection: [When/How discovered]
- Duration: [How long it lasted]
- Resolution: [When fixed]

## Root Cause
[Technical explanation of why it happened]

## Fix
[What was changed to resolve it]

## Impact
- Users affected: [Number/%]
- Features impacted: [List]
- Business impact: [Revenue/UX]

## Lessons Learned
- [What we learned]
- [Process improvements]

## Action Items
- [ ] Add monitoring for X
- [ ] Update documentation
- [ ] Add regression test
- [ ] Review process change
```

## Common Next.js Issues

### 1. Hydration Errors
```typescript
// Problem: Dynamic content
<div>{Math.random()}</div>

// Solution: Use state
const [random] = useState(() => Math.random())
<div>{random}</div>
```

### 2. Dynamic Import Errors
```typescript
// Problem: SSR incompatible library
import Chart from 'chart-lib'

// Solution: Dynamic import
const Chart = dynamic(() => import('chart-lib'), { 
  ssr: false 
})
```

### 3. API Route Errors
```typescript
// Problem: Wrong method
export async function GET() {} // But sending POST

// Solution: Match methods
export async function POST() {}
```

### 4. Build Errors
```bash
# Problem: Module not found
# Solution: Check case sensitivity
import Component from './component' # Wrong
import Component from './Component' # Correct
```

## Debug Tools

1. **Next.js Specific**
   - `/_next/static/chunks` - Check bundle issues
   - `/?_rsc=` - Debug RSC payload
   - React DevTools - Component tree
   - Network tab - API calls

2. **Performance**
   - Lighthouse CI
   - Web Vitals extension
   - React Profiler
   - Bundle analyzer

3. **Error Tracking**
   - Sentry integration
   - LogRocket
   - Custom error boundaries

## Prevention

After fixing:
1. Add regression test
2. Update monitoring
3. Document in team wiki
4. Share learnings
5. Update error handling
