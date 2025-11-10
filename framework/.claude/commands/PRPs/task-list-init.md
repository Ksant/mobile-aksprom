# task-list-init

Create a comprehensive initial task list for a Next.js hackathon or new project, using an information-dense keyword format. This command generates a structured set of tasks that can be parsed by other tools or executed manually.

## Process

The command generates tasks using specific action keywords:
- **ADD**: Install dependencies or add new features
- **MODIFY**: Change existing code
- **UPDATE**: Upgrade or refresh existing elements  
- **CREATE**: Make new files or components
- **REMOVE**: Delete code or dependencies
- **RUN**: Execute commands
- **INTEGRATE**: Connect systems or services
- **RESEARCH**: Investigate solutions

## Output Format

```markdown
## Task List for [Project Name]

### Phase 1: Project Setup
- [ ] CREATE Next.js app with TypeScript and App Router
- [ ] ADD tailwindcss postcss autoprefixer
- [ ] ADD @prisma/client prisma
- [ ] ADD zustand for state management
- [ ] CREATE /app directory structure
- [ ] MODIFY tsconfig.json for strict mode
- [ ] RUN npx shadcn-ui@latest init
- [ ] CREATE .env.local with DATABASE_URL

### Phase 2: Database & Auth
- [ ] CREATE prisma/schema.prisma with User model
- [ ] ADD bcryptjs @types/bcryptjs
- [ ] RUN prisma migrate dev --name init
- [ ] CREATE lib/prisma.ts singleton
- [ ] CREATE server/actions/auth/register.ts
- [ ] CREATE server/actions/auth/login.ts
- [ ] CREATE middleware.ts for route protection
- [ ] ADD next-auth @auth/prisma-adapter

### Phase 3: Core Features
- [ ] CREATE app/(auth)/login/page.tsx
- [ ] CREATE app/(auth)/register/page.tsx
- [ ] CREATE app/dashboard/page.tsx (protected)
- [ ] ADD shadcn components: button form input card
- [ ] CREATE components/auth/login-form.tsx
- [ ] CREATE components/auth/register-form.tsx
- [ ] INTEGRATE Zustand auth store
- [ ] CREATE app/api/health/route.ts

### Phase 4: UI/UX
- [ ] ADD lucide-react for icons
- [ ] CREATE app/layout.tsx with navigation
- [ ] CREATE components/layout/header.tsx
- [ ] CREATE components/layout/footer.tsx
- [ ] ADD shadcn toast component
- [ ] CREATE components/ui/loading-skeleton.tsx
- [ ] MODIFY globals.css for dark mode variables
- [ ] CREATE app/loading.tsx and error.tsx

### Phase 5: Testing & Quality
- [ ] ADD vitest @testing-library/react @testing-library/jest-dom
- [ ] CREATE vitest.config.ts
- [ ] ADD playwright @playwright/test
- [ ] CREATE tests/e2e/auth.spec.ts
- [ ] CREATE tests/unit/components/auth-form.test.tsx
- [ ] RUN npm run type-check
- [ ] RUN npm run lint
- [ ] ADD husky lint-staged for pre-commit

### Phase 6: Deployment Prep
- [ ] CREATE .dockerignore and Dockerfile
- [ ] MODIFY package.json scripts for production
- [ ] CREATE public/robots.txt and sitemap.xml
- [ ] ADD @vercel/analytics
- [ ] CREATE .github/workflows/ci.yml
- [ ] UPDATE README.md with setup instructions
- [ ] CREATE .env.example
- [ ] RUN npm run build for final check
```

## Task Metadata Format

For complex tasks, include metadata:

```markdown
- [ ] CREATE user profile system
  - Files: app/profile/page.tsx, components/profile/*
  - Deps: ADD react-hook-form zod
  - Validation: RUN npm test -- profile
  - Time: 2-3 hours
```

## Integration Examples

### With Authentication
```markdown
- [ ] INTEGRATE NextAuth.js with Prisma adapter
- [ ] CREATE app/api/auth/[...nextauth]/route.ts
- [ ] ADD NEXTAUTH_SECRET to .env.local
- [ ] MODIFY middleware.ts to use NextAuth
```

### With Payment
```markdown
- [ ] ADD stripe @stripe/stripe-js
- [ ] CREATE app/api/webhooks/stripe/route.ts
- [ ] CREATE server/actions/checkout.ts
- [ ] INTEGRATE Stripe checkout with Server Actions
```

### With Real-time
```markdown
- [ ] ADD pusher pusher-js
- [ ] CREATE app/api/pusher/auth/route.ts
- [ ] CREATE hooks/usePusher.ts
- [ ] INTEGRATE real-time updates in components
```

## Validation Commands

Each phase should include validation:

```markdown
### Phase 1 Validation
- [ ] RUN npm run type-check (no errors)
- [ ] RUN npm run lint (no warnings)
- [ ] RUN npm run build (builds successfully)
```

## Best Practices

1. **Ordered Dependencies**: List ADD commands before CREATE commands that use them
2. **Atomic Tasks**: Each task should be completable independently
3. **Clear Outcomes**: Use specific file paths and command outputs
4. **Progressive Enhancement**: Basic functionality → Enhanced features → Polish
5. **Validation Gates**: Include RUN commands to verify each phase

## Example Usage

After generating the task list:
1. Copy to project README or TASKS.md
2. Use with project management tools
3. Convert to GitHub issues
4. Track progress during development
5. Use as checklist for PR reviews

## Common Patterns

### Component Creation Pattern
```markdown
- [ ] CREATE components/feature/component.tsx
- [ ] CREATE components/feature/component.test.tsx  
- [ ] CREATE components/feature/component.stories.tsx
- [ ] ADD component to components/index.ts exports
```

### API Route Pattern
```markdown
- [ ] CREATE app/api/resource/route.ts
- [ ] CREATE types/api/resource.ts
- [ ] CREATE server/services/resource.ts
- [ ] ADD rate limiting middleware
```

### Feature Module Pattern
```markdown
- [ ] CREATE app/(feature)/layout.tsx
- [ ] CREATE app/(feature)/page.tsx
- [ ] CREATE server/actions/feature/*.ts
- [ ] CREATE store/feature-store.ts
- [ ] CREATE tests/e2e/feature.spec.ts
```

## Output

The task list should be:
- Executable in order
- Self-contained per task
- Verifiable with clear outcomes
- Time-estimated for planning
- Grouped by logical phases