# onboarding

Comprehensive onboarding process for new developers joining the Next.js project. This command guides through environment setup, codebase understanding, and first contributions.

## Process

### Phase 1: Environment Setup

1. **Clone and Install**
   ```bash
   git clone [repository-url]
   cd [project-name]
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with required values:
   # - DATABASE_URL
   # - NEXTAUTH_SECRET
   # - Other API keys
   ```

3. **Database Setup**
   ```bash
   # Start PostgreSQL (Docker or local)
   npm run prisma:migrate
   npm run prisma:seed  # If seed exists
   ```

4. **Verify Installation**
   ```bash
   npm run type-check  # No errors
   npm run lint        # No warnings
   npm run build       # Builds successfully
   npm run dev         # Starts on localhost:3000
   ```

### Phase 2: Codebase Orientation

1. **Project Structure Tour**
   ```
   app/              # Next.js App Router
   ├── (auth)/      # Auth routes group
   ├── api/         # API routes
   └── dashboard/   # Protected routes
   
   components/       # React components
   ├── ui/          # shadcn/ui components
   └── features/    # Feature components
   
   server/          # Server-side code
   ├── actions/     # Server Actions
   └── services/    # Business logic
   
   lib/             # Utilities
   prisma/          # Database schema
   public/          # Static assets
   ```

2. **Key Technologies**
   - Next.js 15 with App Router
   - TypeScript for type safety
   - Prisma ORM for database
   - Zustand for state management
   - shadcn/ui for components
   - Tailwind CSS for styling

3. **Important Files**
   - `CLAUDE.md` - AI assistant instructions
   - `README.md` - Project documentation
   - `package.json` - Dependencies and scripts
   - `tsconfig.json` - TypeScript config
   - `prisma/schema.prisma` - Database models

### Phase 3: Development Workflow

1. **Git Workflow**
   ```bash
   # Create feature branch
   git checkout -b feature/your-feature
   
   # Make changes
   # Use conventional commits
   git add .
   git commit -m "feat: add user profile"
   
   # Push and create PR
   git push -u origin feature/your-feature
   gh pr create
   ```

2. **Common Commands**
   ```bash
   npm run dev          # Development server
   npm run build        # Production build
   npm test             # Run tests
   npm run test:e2e     # E2E tests
   npm run prisma:studio    # Prisma Studio
   ```

3. **Code Standards**
   - Use Server Components by default
   - Client Components only when needed
   - Follow existing patterns
   - Write tests for new features
   - Use TypeScript strictly

### Phase 4: First Contribution

**Starter Tasks** (pick one):

1. **Add Loading State**
   - Find a page without loading.tsx
   - Create appropriate skeleton
   - Test loading behavior

2. **Fix TypeScript Error**
   - Run `npm run type-check`
   - Fix any "any" types
   - Ensure strict typing

3. **Add Unit Test**
   - Find untested component
   - Write test with Vitest
   - Achieve 100% coverage

4. **Improve Documentation**
   - Update README
   - Add JSDoc comments
   - Document API endpoints

### Phase 5: Learning Resources

1. **Internal Documentation**
   - `/PRPs/ai_docs/` - Curated guides
   - Previous PRPs for examples
   - Team conventions doc

2. **External Resources**
   - [Next.js Docs](https://nextjs.org/docs)
   - [Prisma Docs](https://www.prisma.io/docs)
   - [shadcn/ui](https://ui.shadcn.com)
   - [Zustand](https://zustand-demo.pmnd.rs)

3. **Getting Help**
   - Check existing PRPs
   - Use `/prime-core` command
   - Ask in team chat
   - Review similar PRs

## Onboarding Checklist

### Day 1
- [ ] Environment setup complete
- [ ] Project runs locally
- [ ] Joined team channels
- [ ] Read CLAUDE.md and README

### Week 1
- [ ] Completed codebase tour
- [ ] Made first PR
- [ ] Attended team standup
- [ ] Set up all tools

### Month 1
- [ ] Comfortable with codebase
- [ ] Shipped 5+ PRs
- [ ] Wrote documentation
- [ ] Helped another dev

## Common Issues

### Installation Problems
```bash
# Node version mismatch
nvm use 20  # Use Node 20+

# pnpm not found
# Switch to npm: use scripts from package.json

# Database connection
# Check DATABASE_URL in .env.local
```

### Build Errors
```bash
# Clear caches
rm -rf .next node_modules
npm install
npm run build

# Type errors
npm run type-check --no-emit
```

### Development Tips

1. **Use Claude Code Commands**
   - `/prime-core` - Load project context
   - `/nextjs-component-create` - New components
   - `/review-staged-unstaged` - Code review

2. **Performance First**
   - Check bundle size impact
   - Use dynamic imports
   - Optimize images

3. **Best Practices**
   - Server Components default
   - Validate with Zod
   - Handle errors gracefully
   - Test edge cases

## Next Steps

After onboarding:
1. Pick a medium-sized feature
2. Create a PRP for it
3. Implement with best practices
4. Get code review
5. Ship to production! 🚀
