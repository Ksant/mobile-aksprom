# Next.js PRP Framework - Commands Overview

## Available Commands

### Core PRP Commands (/PRPs/)
- ✅ `prp-base-create` - Comprehensive PRP creation with research
- ✅ `prp-base-execute` - Execute PRPs with validation
- ✅ `prp-planning-create` - Create detailed planning documents
- ✅ `prp-spec-create` - Specification for transformations
- ✅ `prp-spec-execute` - Execute transformation specs
- ✅ `prp-task-create` - Lightweight task PRPs
- ✅ `prp-task-execute` - Execute focused tasks
- ✅ `task-list-init` - Create comprehensive task lists
- ✅ `api-contract-define` - Define API contracts

### Next.js Specific Commands (/nextjs/)
- ✅ `nextjs-component-create` - Create components (Server/Client)
- ✅ `nextjs-route-create` - Create App Router pages
- ✅ `nextjs-server-action` - Create Server Actions (now primarily for triggering Inngest jobs)
- ✅ `zustand-store-create` - Create state stores
- ✅ `prisma-schema-update` - Update database schema

### Inngest Specific Commands (/inngest/)
- ✅ `inngest-function-create` - Create Inngest background functions

### Development Commands (/development/)
- ✅ `prime-core` - Load project context
- ✅ `smart-commit` - Intelligent git commits
- ✅ `onboarding` - New developer onboarding
- ✅ `create-pr` - Create pull requests
- ✅ `debug-RCA` - Debug and root cause analysis
- ✅ `new-dev-branch` - Create development branches

### Code Quality Commands (/code-quality/)
- ✅ `review-staged-unstaged` - Review git changes

### Git Operations (/git-operations/)
- ✅ `conflict-resolver-general` - Resolve merge conflicts

## Commands to Add in Future

### Remaining Git Operations
- `conflict-resolver-specific` - File-type specific conflict resolution
- `smart-resolver` - AI-assisted conflict resolution

### Code Quality Enhancements
- `refactor-simple` - Guided refactoring
- `review-general` - Full codebase review

### Rapid Development (Experimental)
- `hackathon-research` - Quick research for hackathons
- `hackathon-prp-parallel` - Parallel PRP creation
- `user-story-rapid` - Rapid user story development
- `parallel-prp-creation` - Create multiple PRPs
- `prp-analyze-run` - Analyze and run PRPs
- `prp-validate` - Validate PRP quality

### Next.js Specific (Future)
- `nextjs-middleware-create` - Create middleware
- `nextjs-api-route-create` - Create API routes
- `nextjs-test-create` - Generate tests
- `vercel-deploy-check` - Pre-deployment checks
- `performance-optimize` - Performance optimization
- `seo-meta-update` - SEO improvements

### Database & ORM
- `prisma-seed-create` - Generate seed data
- `migration-rollback` - Safe migration rollback
- `db-performance-check` - Query optimization

### Testing
- `test-coverage-improve` - Increase test coverage
- `e2e-scenario-create` - Create E2E test scenarios
- `test-data-generate` - Generate test data

## Usage Patterns

### For New Features
```bash
/prp-base-create generate-lesson-content
/prp-base-execute PRPs/generate-lesson-content.md
```

### For Quick Tasks
```bash
/prp-task-create "Add loading skeleton"
/prp-task-execute PRPs/tasks/add-loading-skeleton.md
```

### For Refactoring
```bash
/prp-spec-create migrate-to-app-router
/prp-spec-execute PRPs/specifications/migrate-to-app-router.md
```

### For Development Workflow
```bash
/prime-core
/new-dev-branch feature/lesson-generation
# ... develop ...
/review-staged-unstaged
/smart-commit
/create-pr
```

## Command Categories

### 🎯 Planning & Architecture
- Planning documents
- API contracts
- Specifications
- Task lists

### 🛠 Implementation
- Component creation
- Route creation
- Server Actions
- State management
- **Inngest function creation**

### 🔍 Quality & Review
- Code review
- Debugging
- RCA
- Conflict resolution

### 🚀 Deployment & Operations
- PR creation
- Commit management
- Branch management
- Onboarding

## Best Practices

1.  **Start with Context**: Always run `/prime-core` first
2.  **Plan Before Code**: Use planning commands for complex features
3.  **Validate Often**: Use review commands before committing
4.  **Document Well**: Create PRPs for significant changes
5.  **Automate Workflow**: Chain commands for efficiency
6.  **Offload Heavy Tasks**: Use Inngest for long-running operations.

---