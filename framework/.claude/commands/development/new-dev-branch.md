# new-dev-branch [branch-name] [base-branch]

Create a new development branch with proper setup, ensuring clean state and following team conventions. This command handles branch creation, dependency updates, and initial setup for feature development.

## Process

### Phase 1: Pre-flight Checks

1. **Ensure Clean State**
   ```bash
   # Check for uncommitted changes
   git status
   
   # If changes exist:
   git stash save "WIP: before creating [branch-name]"
   # or
   git add . && git commit -m "wip: save current work"
   ```

2. **Update Base Branch**
   ```bash
   # Switch to base branch (default: main/development)
   git checkout [base-branch || main]
   git pull origin [base-branch || main]
   ```

3. **Verify Build**
   ```bash
   # Ensure base is stable
   npm install
   npm run type-check
   npm test
   npm run build
   ```

### Phase 2: Branch Creation

1. **Create Branch**
   ```bash
   # Feature branch
   git checkout -b feature/[branch-name]
   
   # Bugfix branch
   git checkout -b fix/[branch-name]
   
   # Chore/refactor
   git checkout -b chore/[branch-name]
   ```

2. **Branch Naming Conventions**
   ```
   feature/user-authentication
   feature/add-shopping-cart
   fix/header-mobile-layout
   fix/api-timeout-error
   chore/update-dependencies
   refactor/optimize-queries
   docs/api-documentation
   ```

### Phase 3: Environment Setup

1. **Install Dependencies**
   ```bash
   # Clean install to match lock file
   rm -rf node_modules
   npm install
   
   # If new deps needed
   npm install [package-name]
   npm install -D [dev-package-name]
   ```

2. **Database Sync**
   ```bash
   # Run any pending migrations
   npm run prisma:migrate
   
   # Sync schema if needed
   npm run prisma:generate
   
   # Fresh seed data (optional)
   npx prisma migrate reset
   ```

3. **Environment Variables**
   ```bash
   # Check for new variables
   diff .env.example .env.local
   
   # Update if needed
   echo "NEW_VAR=value" >> .env.local
   ```

### Phase 4: Initial Setup

1. **Create Feature Structure**
   ```bash
   # Example: Creating user profile feature
   mkdir -p app/profile
   mkdir -p components/profile
   mkdir -p server/actions/profile
   mkdir -p tests/profile
   ```

2. **Set Up Tracking**
   ```bash
   # Create initial commit
   git add .
   git commit -m "chore: initial branch setup for [feature-name]"
   
   # Push and set upstream
   git push -u origin feature/[branch-name]
   ```

3. **Create Draft PR (Optional)**
   ```bash
   # Create PR early for visibility
   gh pr create --draft \
     --title "feat: [branch-name]" \
     --body "## Description\n\nWIP: [What this PR will do]\n\n## Tasks\n- [ ] Implementation\n- [ ] Tests\n- [ ] Documentation"
   ```

### Phase 5: Development Workflow

1. **Regular Commits**
   ```bash
   # Conventional commits
   git add [files]
   git commit -m "feat: add user profile component"
   git commit -m "test: add profile component tests"
   git commit -m "docs: update profile API docs"
   ```

2. **Keep Updated with Base**
   ```bash
   # Regularly sync with base
   git fetch origin
   git rebase origin/[base-branch]
   
   # Or merge if preferred
   git merge origin/[base-branch]
   ```

3. **Push Changes**
   ```bash
   # Regular pushes
   git push
   
   # After rebase
   git push --force-with-lease
   ```

## Branch Strategies

### Feature Branch
```bash
# Long-running feature
git checkout -b feature/oauth-integration

# Create sub-branches if needed
git checkout -b feature/oauth-integration-google
git checkout -b feature/oauth-integration-github
```

### Hotfix Branch
```bash
# From production
git checkout main
git checkout -b hotfix/critical-auth-bug

# Quick fix and deploy
```

### Experimental Branch
```bash
# For trying ideas
git checkout -b experiment/new-architecture

# Can be thrown away
```

## Best Practices

### 1. Branch Hygiene
```bash
# Delete merged branches
git branch -d feature/completed-feature

# Clean up remote branches
git push origin --delete feature/completed-feature

# Prune remote tracking
git remote prune origin
```

### 2. Commit Guidelines
```bash
# Atomic commits
git add components/Header.tsx
git commit -m "feat(ui): add responsive header"

git add tests/Header.test.tsx  
git commit -m "test(ui): add header component tests"
```

### 3. Work in Progress
```bash
# Save WIP before switching
git add .
git commit -m "wip: partial implementation"

# Come back later
git checkout feature/my-feature
git reset HEAD~1  # Undo WIP commit
```

## Common Workflows

### Starting Fresh Feature
```bash
/new-dev-branch user-dashboard main
cd app && mkdir dashboard
npm install recharts  # If needed
# Start coding...
```

### Bug Fix from Issue
```bash
# From issue #123
/new-dev-branch fix-login-redirect-123 main
# Fix the bug
git commit -m "fix: correct login redirect logic

Fixes #123"
```

### Refactoring
```bash
/new-dev-branch refactor-api-structure development
# Make changes
# Ensure tests pass
git commit -m "refactor: reorganize API routes for clarity"
```

## Troubleshooting

### Merge Conflicts
```bash
# During rebase
git rebase origin/main
# Fix conflicts
git add .
git rebase --continue
```

### Wrong Base Branch
```bash
# Change base
git rebase --onto main development feature/my-feature
```

### Accidental Changes
```bash
# Undo last commit
git reset --soft HEAD~1

# Reset to remote
git reset --hard origin/feature/my-feature
```

## Checklist

Before starting work:
- [ ] Base branch is up to date
- [ ] No uncommitted changes
- [ ] Dependencies installed
- [ ] Database migrated
- [ ] Tests passing
- [ ] Branch pushed to remote
- [ ] PR created (if using PR workflow)

## Tips

1. **Branch Early**: Create branch before making changes
2. **Small Branches**: Easier to review and merge
3. **Clear Names**: Branch name should explain purpose
4. **Regular Syncs**: Keep up with base branch
5. **Clean History**: Use interactive rebase if needed
