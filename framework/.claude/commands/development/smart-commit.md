# smart-commit [additional-instructions]

Intelligently analyze git changes and create well-formatted commits following conventional commit standards, with special attention to Next.js project structure.

## Process

1. **Analyze current changes** (parallel execution):
   ```bash
   git status
   git diff
   git diff --staged
   ```

2. **Categorize changes by type**:
   - **feat**: New features (components, routes, stores)
   - **fix**: Bug fixes
   - **perf**: Performance improvements
   - **refactor**: Code restructuring
   - **style**: Formatting, missing semi-colons
   - **test**: Adding tests
   - **docs**: Documentation only
   - **chore**: Maintenance tasks
   - **build**: Build system changes
   - **ci**: CI configuration

3. **Determine scope** based on Next.js structure:
   - `app`: App router changes
   - `components`: Component changes
   - `server`: Server actions
   - `prisma`: Database changes
   - `ui`: shadcn/ui components
   - `store`: Zustand stores
   - `lib`: Utilities
   - `config`: Configuration

4. **Interactive workflow**:
   ```
   Current changes:
   - Modified: app/dashboard/page.tsx
   - Modified: components/ui/chart.tsx
   - New: server/actions/analytics.ts
   - Modified: prisma/schema.prisma
   
   Suggested commits:
   
   1. feat(prisma): add analytics model for dashboard data
      - prisma/schema.prisma
   
   2. feat(server): implement analytics server actions
      - server/actions/analytics.ts
   
   3. feat(app): create dashboard page with analytics
      - app/dashboard/page.tsx
      - components/ui/chart.tsx
   
   Would you like to:
   [1] Create all commits as suggested
   [2] Modify commit messages
   [3] Different grouping
   [4] Single commit
   ```

5. **Commit message format**:
   ```
   <type>(<scope>): <subject>
   
   <body>
   
   <footer>
   ```

   Examples:
   ```
   feat(app): add user dashboard with analytics
   
   - Implement dashboard route with Server Components
   - Add analytics charts using shadcn/ui
   - Fetch data with Prisma in page component
   - Include loading and error states
   
   Closes #123
   ```

6. **Best practices for Next.js commits**:
   - Separate database migrations from feature code
   - Group related UI components together
   - Keep Server Actions in separate commits
   - Commit generated files (like Prisma client) separately

7. **Staging strategy**:
   ```bash
   # Stage related files together
   git add prisma/schema.prisma
   git commit -m "feat(prisma): add user profile model"
   
   git add "app/profile/*" "components/profile/*"
   git commit -m "feat(app): implement user profile page"
   ```

## Common Patterns

**Database changes**:
```
feat(prisma): add [model] for [feature]
fix(prisma): correct [issue] in [model] relation
chore(prisma): migrate database schema
```

**Component changes**:
```
feat(components): create [Component] with [feature]
fix(ui): resolve [issue] in [Component]
refactor(components): extract [Component] from [Parent]
```

**Route changes**:
```
feat(app): add [route] page
fix(app): handle [edge case] in [route]
perf(app): optimize [route] data fetching
```

**Server Actions**:
```
feat(server): implement [action] for [feature]
fix(server): validate [input] in [action]
perf(server): optimize [action] query
```

## Validation

Before committing:
1. Run `npm run lint` to ensure code quality
2. Run `npm run type-check` for TypeScript
3. Run `npm test` if tests exist
4. Ensure no console.logs or debug code

## Special Cases

**Breaking changes**:
```
feat(api)!: change response format for posts endpoint

BREAKING CHANGE: Response now includes author data by default
```

**Multiple types**:
When changes include both features and fixes, prioritize by impact:
- If mainly adding functionality → feat
- If mainly fixing issues → fix

**Dependencies**:
```
chore(deps): update Next.js to v15.0.0
chore(deps): add zustand for state management
```

## After Commit

Suggest next actions:
- Push to remote: `git push origin feature-branch`
- Create PR: `gh pr create`
- Update documentation
- Run deployment checks
