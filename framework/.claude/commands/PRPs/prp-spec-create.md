# prp-spec-create [spec-name]

Create a specification-driven PRP for complex transformations, refactorings, or system overhauls in Next.js applications. This command generates PRPs that document current state, desired state, and provide a clear transformation path with validation at each step.

## Process

### Phase 1: Current State Analysis

**Deep Codebase Analysis**:
- Map existing architecture
- Document current patterns
- Identify pain points
- Measure current metrics
- List dependencies

**Current State Documentation**:
```markdown
## Current State
- Architecture: [Pages Router/App Router/Hybrid]
- State Management: [Redux/Context/Local]
- Styling: [CSS Modules/Tailwind/styled-components]
- Data Fetching: [getServerSideProps/SWR/React Query]
- Performance: [Core Web Vitals scores]
```

### Phase 2: Desired State Specification

**Research Best Practices**:
- Next.js 15 patterns
- Modern React patterns
- Performance optimizations
- Security improvements
- Developer experience

**Desired State Documentation**:
```markdown
## Desired State
- Architecture: App Router with RSC
- State Management: Zustand for client, Server state for data
- Styling: Tailwind CSS with shadcn/ui
- Data Fetching: Server Components + Server Actions
- Performance: 95+ Lighthouse scores
```

### Phase 3: Transformation Blueprint

Creates hierarchical task structure:

```markdown
## Transformation Tasks

### Phase 1: Foundation (Week 1)
TASK-001: Set up new Next.js 15 project structure
  └─ TASK-001.1: Initialize App Router
  └─ TASK-001.2: Configure TypeScript strict mode
  └─ TASK-001.3: Set up Tailwind CSS
  └─ TASK-001.4: Install shadcn/ui

### Phase 2: Core Migration (Week 2-3)
TASK-002: Migrate authentication system
  └─ TASK-002.1: Convert to NextAuth.js v5
  └─ TASK-002.2: Implement middleware protection
  └─ TASK-002.3: Create auth Server Actions

TASK-003: Migrate data layer
  └─ TASK-003.1: Set up Prisma with existing schema
  └─ TASK-003.2: Convert API routes to Server Actions
  └─ TASK-003.3: Implement proper error handling
```

### Phase 4: Validation Strategy

Each task includes validation:

```markdown
## Validation Gates

### TASK-001 Validation:
```bash
# Type safety
npm run type-check

# Build succeeds
npm run build

# Tests pass
npm run test
```

### TASK-002 Validation:
```bash
# Auth flow works
npm run test:e2e -- auth.spec.ts

# No security vulnerabilities
npm audit
```
```

## Spec Structure

```markdown
# [Spec Name] Specification PRP

## Overview
[What transformation is being performed and why]

## Current State
[Detailed documentation of existing system]

## Desired State
[Clear specification of target architecture]

## Transformation Strategy
[Phased approach with dependencies]

## Task Hierarchy
[Detailed task breakdown with IDs]

## Validation Criteria
[How to verify each phase]

## Rollback Plan
[How to revert if needed]

## Success Metrics
[Measurable outcomes]
```

## Examples

- `/prp-spec-create pages-to-app-router` - Migrate from Pages to App Router
- `/prp-spec-create add-typescript` - Add TypeScript to JavaScript project
- `/prp-spec-create performance-optimization` - Comprehensive performance overhaul
- `/prp-spec-create monolith-to-microservices` - Architecture transformation

## Task Format

```markdown
TASK-[ID]: [Action] [Target]
├─ Description: [What and why]
├─ Prerequisites: [TASK-XXX, TASK-YYY]
├─ Implementation:
│  - CREATE app/components/Example.tsx
│  - MOVE pages/api/* to app/api/*
│  - UPDATE imports in 15 files
│  - DELETE legacy code
├─ Validation:
│  - [ ] npm run type-check passes
│  - [ ] npm run test passes
│  - [ ] Manual testing checklist
└─ Rollback: [How to undo]
```

## Output

Saves to: `PRPs/specifications/[spec-name]-spec.md`

## Quality Checklist

A good specification PRP has:
- ✅ Clear current state documentation
- ✅ Specific desired state definition
- ✅ Measurable transformation goals
- ✅ Hierarchical task breakdown
- ✅ Dependencies clearly mapped
- ✅ Validation at each step
- ✅ Rollback strategies
- ✅ Time estimates
- ✅ Risk assessment
- ✅ TypeScript migration paths
- ✅ Server/Client boundaries defined
- ✅ API Routes to Server Actions migration

## Next Steps

1. Review the specification
2. Validate task dependencies
3. Use `/prp-spec-execute` to run
4. Track progress with task IDs
5. Validate at each phase