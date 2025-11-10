# conflict-resolver-general

Systematically resolve git merge conflicts using best practices and team conventions. This command provides a structured approach to handling conflicts in any type of file.

## Process

### Phase 1: Assess the Situation

1. **Identify Conflict Scope**
   ```bash
   # See all conflicted files
   git status
   
   # Count conflicts
   git diff --name-only --diff-filter=U | wc -l
   
   # See conflict markers
   git diff --check
   ```

2. **Understand the Branches**
   ```bash
   # What are we merging?
   git log --oneline HEAD..MERGE_HEAD
   git log --oneline MERGE_HEAD..HEAD
   
   # Recent changes in conflicted files
   git log -p --merge -- [conflicted-file]
   ```

3. **Categorize Conflicts**
   ```
   - Code conflicts (logic changes)
   - Import conflicts (different dependencies)
   - Type conflicts (TypeScript interfaces)
   - Style conflicts (formatting)
   - Config conflicts (settings/env)
   - Schema conflicts (database/API)
   ```

### Phase 2: Resolution Strategy

1. **Automatic Resolution (When Possible)**
   ```bash
   # Take their version (incoming)
   git checkout --theirs [file]
   
   # Take our version (current)
   git checkout --ours [file]
   
   # For package-lock.json / pnpm-lock.yaml
   rm pnpm-lock.yaml
   npm install
   git add pnpm-lock.yaml
   ```

2. **Manual Resolution Process**
   ```bash
   # Open in merge tool
   git mergetool
   
   # Or manually edit
   code [conflicted-file]
   ```

3. **Conflict Markers**
   ```typescript
   <<<<<<< HEAD (Current branch)
   const userRole = 'admin';
   =======
   const userRole = 'user';
   >>>>>>> feature/update-roles (Incoming branch)
   ```

### Phase 3: Resolution Patterns

#### Code Conflicts
```typescript
// Conflict: Different implementations
<<<<<<< HEAD
export async function getUser(id: string) {
  return await prisma.user.findUnique({
    where: { id }
  });
}
=======
export async function getUser(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true }
  });
  if (!user) throw new NotFoundError();
  return user;
}
>>>>>>> feature/enhanced-user

// Resolution: Combine best of both
export async function getUser(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true }
  });
  if (!user) throw new NotFoundError();
  return user;
}
```

#### Import Conflicts
```typescript
// Conflict: Different imports
<<<<<<< HEAD
import { Button } from '@/components/ui/button';
import { useState } from 'react';
=======
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
>>>>>>> feature/new-ui

// Resolution: Merge all imports
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
```

#### Type Conflicts
```typescript
// Conflict: Interface changes
<<<<<<< HEAD
interface User {
  id: string;
  email: string;
  name: string;
}
=======
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
}
>>>>>>> feature/user-roles

// Resolution: Include all fields
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
}
```

### Phase 4: Validation

1. **Syntax Check**
   ```bash
   # TypeScript files
   npm run type-check
   
   # Linting
   npm run lint
   
   # Build test
   npm run build
   ```

2. **Functionality Test**
   ```bash
   # Run tests
   npm test
   
   # Specific test for changed files
   npm test [affected-component]
   
   # E2E if needed
   npm run test:e2e
   ```

3. **Visual Verification**
   ```bash
   # Start dev server
   npm run dev
   
   # Check:
   - UI renders correctly
   - Features work as expected
   - No console errors
   ```

### Phase 5: Finalize

1. **Mark as Resolved**
   ```bash
   # After fixing conflicts
   git add [resolved-file]
   
   # Or mark all resolved
   git add .
   ```

2. **Complete the Merge**
   ```bash
   # Continue merge
   git merge --continue
   
   # Or if rebasing
   git rebase --continue
   ```

3. **Verify Result**
   ```bash
   # Check no conflicts remain
   git status
   
   # Review the merge commit
   git show HEAD
   ```

## Common Conflict Scenarios

### Package Lock Files
```bash
# Always regenerate
rm -f pnpm-lock.yaml package-lock.json
npm install
git add pnpm-lock.yaml
```

### Database Migrations
```bash
# Reorder migrations if needed
# Check migration timestamps
# Run migrations to verify
npm run prisma:migrate
```

### Environment Variables
```bash
# Merge both sets
# Check for duplicates
# Verify in .env.example
sort .env.example | uniq
```

### API Routes
```typescript
// Ensure no duplicate routes
// Check HTTP methods match
// Verify middleware order
```

## Conflict Resolution Tools

### VS Code
```
- Built-in merge editor
- GitLens extension
- Accept Current/Incoming/Both buttons
```

### Command Line
```bash
# Configure merge tool
git config --global merge.tool vimdiff

# Use it
git mergetool
```

### GUI Tools
```
- GitHub Desktop
- Sourcetree
- GitKraken
- Fork
```

## Best Practices

### 1. Communicate
```bash
# Before resolving major conflicts
# Check with teammate who made changes
gh pr comment -b "Resolving conflicts in auth logic. @teammate can you verify my resolution?"
```

### 2. Small Merges
```bash
# Merge main frequently
git fetch origin
git merge origin/main
# Don't let branches diverge too far
```

### 3. Conflict Prevention
```bash
# Pull before starting work
git pull origin main

# Rebase feature branches
git rebase origin/main
```

### 4. Test Thoroughly
```bash
# After resolution
npm test
npm run build
npm run test:e2e
```

## Complex Conflict Resolution

### Strategy: Split and Conquer
```bash
# For many conflicts
# Resolve one file at a time
git status | grep "both modified" | head -1
# Fix that file
git add [file]
# Repeat
```

### Strategy: Temporary Branch
```bash
# Create safety branch
git branch conflict-backup

# If resolution goes wrong
git reset --hard conflict-backup
```

### Strategy: Three-way Merge
```bash
# See common ancestor
git show :1:file.txt  # Base
git show :2:file.txt  # Ours
git show :3:file.txt  # Theirs
```

## Post-Resolution

1. **Document Complex Resolutions**
   ```markdown
   ## Merge Resolution Notes
   - Combined error handling from both branches
   - Kept new authentication flow
   - Updated types to include both changes
   ```

2. **Run Full Test Suite**
   ```bash
   npm run test
   ```

3. **Notify Team**
   ```bash
   # In PR
   "Resolved conflicts by [explanation]"
   ```
