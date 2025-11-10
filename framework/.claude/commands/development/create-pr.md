# create-pr

Create a comprehensive pull request with proper description, testing checklist, and deployment notes. Follows best practices for code review and team collaboration.

## Process

### Phase 1: Pre-PR Checks

1. **Ensure Branch is Ready**
   ```bash
   # Check status
   git status
   
   # Run all quality checks
   npm run type-check
   npm run lint
   npm test
   npm run build
   
   # Check for console.logs
   grep -r "console.log" --include="*.ts" --include="*.tsx" app/ components/
   ```

2. **Update with Base**
   ```bash
   # Sync with latest
   git fetch origin
   git rebase origin/main
   # or
   git merge origin/main
   ```

3. **Clean Up Commits (Optional)**
   ```bash
   # Interactive rebase to clean history
   git rebase -i origin/main
   
   # Squash WIP commits
   # Reword commit messages
   # Remove debug commits
   ```

### Phase 2: Prepare PR Content

1. **Analyze Changes**
   ```bash
   # Summary of changes
   git diff origin/main --stat
   
   # Detailed diff
   git diff origin/main
   
   # List of commits
   git log origin/main..HEAD --oneline
   ```

2. **Generate PR Description**
   ```markdown
   ## Description
   [Clear summary of what this PR does and why]
   
   ## Type of Change
   - [ ] Bug fix (non-breaking change)
   - [x] New feature (non-breaking change)
   - [ ] Breaking change
   - [ ] Documentation update
   - [ ] Performance improvement
   - [ ] Refactoring
   
   ## Changes Made
   - Added user profile page with edit functionality
   - Implemented Server Actions for profile updates
   - Added Zod validation for form inputs
   - Created responsive UI with shadcn components
   
   ## Screenshots/Videos
   [If UI changes, include before/after screenshots]
   
   ## How to Test
   1. Navigate to /profile
   2. Click "Edit Profile"
   3. Update information and save
   4. Verify changes persist
   5. Check error handling with invalid data
   ```

### Phase 3: Create Pull Request

Using GitHub CLI:
```bash
gh pr create \
  --title "feat: add user profile management" \
  --body "$(cat pr-description.md)" \
  --base main \
  --assignee @me \
  --label "enhancement,needs-review"
```

Or create interactively:
```bash
gh pr create --fill
# Edit the generated description
```

### Phase 4: PR Template

```markdown
## Summary
[One-line summary of changes]

## Motivation
[Why are we making this change? Link to issue/ticket]

Closes #[issue-number]

## Detailed Changes

### Frontend
- [ ] Added/modified components
- [ ] Updated styles
- [ ] Added animations/transitions
- [ ] Responsive design verified

### Backend
- [ ] Added/modified API routes
- [ ] Updated database schema
- [ ] Added Server Actions
- [ ] Modified business logic

### Database
- [ ] Migration created
- [ ] Seeds updated
- [ ] Indexes optimized
- [ ] Backwards compatible

## Testing

### Automated Tests
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] E2E tests added/updated
- [ ] All tests passing

### Manual Testing
- [ ] Tested on Chrome
- [ ] Tested on Safari
- [ ] Tested on mobile
- [ ] Tested error scenarios
- [ ] Tested edge cases

### Performance
- [ ] No performance regression
- [ ] Lighthouse score maintained
- [ ] Bundle size impact: +X KB
- [ ] Database queries optimized

## Security
- [ ] Input validation implemented
- [ ] Authentication checked
- [ ] Authorization verified
- [ ] No sensitive data exposed
- [ ] SQL injection prevented

## Deployment Notes
- [ ] Environment variables added to `.env.example`
- [ ] Migration must run before deployment
- [ ] Feature flag: `ENABLE_PROFILE_EDIT`
- [ ] Cache invalidation needed
- [ ] Monitoring alerts configured

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No console.logs or debug code
- [ ] TypeScript types are strict
- [ ] Accessibility checked

## Related
- Issue: #123
- Design: [Figma link]
- API Docs: [Swagger link]
- Previous PR: #456
```

### Phase 5: Post-Creation

1. **Add Reviewers**
   ```bash
   # Add specific reviewers
   gh pr edit --add-reviewer username1,username2
   
   # Add team
   gh pr edit --add-reviewer org/team-name
   ```

2. **Update PR Status**
   ```bash
   # Mark as ready (if was draft)
   gh pr ready
   
   # Convert to draft (if need more work)
   gh pr edit --draft
   ```

3. **Link Issues**
   ```bash
   # Link to issue
   gh issue develop 123 --checkout
   
   # Or in PR body
   "Fixes #123"
   "Closes #123"
   "Resolves #123"
   ```

## PR Best Practices

### 1. Title Format
```
feat: add user authentication system
fix: resolve memory leak in dashboard
docs: update API documentation
refactor: simplify payment processing
test: add integration tests for checkout
chore: update dependencies
```

### 2. Size Guidelines
- **Small**: < 100 lines (quick review)
- **Medium**: 100-500 lines (normal review)
- **Large**: > 500 lines (consider splitting)

### 3. Review Readiness
```bash
# Self-review checklist
- [ ] Reviewed my own diff
- [ ] Tested all scenarios
- [ ] No leftover TODOs
- [ ] Meaningful variable names
- [ ] No commented code
- [ ] Error handling complete
```

### 4. Response to Feedback
```markdown
## Changes after review:
- Fixed TypeScript error in UserProfile component
- Added missing test case for error scenario
- Improved error message clarity
- Refactored duplicate code into utility function
```

## Common PR Scenarios

### Feature PR
```bash
gh pr create \
  --title "feat: implement shopping cart functionality" \
  --body "## Summary\nAdds complete shopping cart with add/remove items and checkout\n\n## Features\n- Add to cart\n- Update quantities\n- Remove items\n- Persist cart in localStorage\n- Checkout flow"
```

### Bug Fix PR
```bash
gh pr create \
  --title "fix: resolve hydration error on product page" \
  --body "## Problem\nProduct page throws hydration error due to date formatting\n\n## Solution\nUse consistent date formatting between server and client\n\n## Testing\nManually tested on multiple products\nAdded regression test"
```

### Refactor PR
```bash
gh pr create \
  --title "refactor: migrate API routes to Server Actions" \
  --body "## Motivation\nImprove performance and reduce complexity\n\n## Changes\n- Converted 5 API routes to Server Actions\n- Removed unnecessary middleware\n- Simplified error handling\n\n## No functional changes"
```

## PR Review Guidelines

For reviewers:
```markdown
## Review Checklist
- [ ] Code logic is correct
- [ ] No security vulnerabilities
- [ ] Performance implications considered
- [ ] Tests cover new functionality
- [ ] Documentation is updated
- [ ] UI/UX matches requirements
- [ ] Database changes are safe
- [ ] Error handling is robust
```

## Deployment Considerations

Include in PR:
```markdown
## Pre-deployment
- [ ] Run migrations: `npx prisma migrate deploy`
- [ ] Update env vars: Add `NEW_FEATURE_FLAG=true`
- [ ] Clear cache: Redis keys `user:*`

## Post-deployment
- [ ] Verify feature flag enabled
- [ ] Check error rates
- [ ] Monitor performance metrics
- [ ] Test critical user flows
```

## Tips

1. **Draft Early**: Create draft PR for long features
2. **Small PRs**: Easier to review and merge
3. **Visual Changes**: Always include screenshots
4. **Break Changes**: Clearly mark and document
5. **Dependencies**: Note any new packages added
