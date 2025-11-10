# PRPs-nextjs: Universal PRP Framework for Next.js

A comprehensive Product Requirement Prompt (PRP) framework for building production‑ready Next.js applications with Claude Code. The template is domain‑agnostic, ships with background jobs and storage adapters, and runs out‑of‑the‑box without external services.

## 🚀 What is PRP?

**PRP = PRD + curated codebase intelligence + agent/runbook**

PRPs enable AI agents to deliver production‑ready code on the first pass by providing:
- Comprehensive context and documentation
- Executable validation loops
- Implementation blueprints with exact patterns
- Built-in quality gates

## 🛠 Technology Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety throughout
- **Prisma** - Type-safe database ORM
- **PostgreSQL** - Relational database
- **Zustand** - Lightweight state management
- **shadcn/ui** - High-quality React components
- **Tailwind CSS** - Utility-first CSS
- **Inngest** - Reliable background job orchestration

## 📁 Project Structure

```
PRPs-nextjs/
├── .claude/
│   ├── commands/           # 30+ Claude Code commands
│   │   ├── PRPs/          # PRP creation/execution
│   │   ├── nextjs/        # Next.js specific commands
│   │   ├── development/   # Core dev utilities
│   │   ├── inngest/       # NEW: Inngest specific commands
│   │   └── code-quality/  # Review & refactoring
│   └── settings.local.json # Tool permissions
├── PRPs/
│   ├── templates/         # PRP templates
│   ├── scripts/          # PRP runner utility
│   │   └── *.md              # Example PRPs
├── app/                  # Next.js App Router
├── components/           # React components
├── lib/                  # Utilities (config, jobs, storage)
├── prisma/               # Database schema (optional)
├── server/               # Server Actions (optional)
├── adapters/             # Universal adapters (jobs, storage)
├── ports/                # Adapter contracts (ports)
├── inngest/             # Inngest client and functions (optional)
```

## 🚦 Getting Started

### Prerequisites

- Node.js 20+
- npm 10+ (MANDATORY - do not use pnpm/yarn)
- Claude Code access
- Optional: PostgreSQL (only if you add Prisma models)

### Initial Setup

1.  **Clone and setup:**
```bash
git clone [your-repo]
cd PRPs-nextjs
npm install
```

2.  **Configure environment:**
```bash
cp .env.example .env
# Defaults run without external services:
# JOB_ADAPTER=noop, STORAGE_ADAPTER=noop
# Switch to real providers when needed (see Adapters section)
```

3.  **Setup database (optional):**
```bash
# Only if you add Prisma models/migrations
npm run prisma:migrate
npm run prisma:seed # Optional: add seed data
```

4.  **Start development:**
```bash
npm run dev
# To run background jobs with Inngest (optional)
npm run inngest:dev
```

## 🤖 Using Claude Code Commands

### Core Commands

#### `/prime-core`
Load project context into Claude Code. Always run this first in a new session.

#### `/nextjs-component-create [name] [type]`
Create new components following best practices:
```
/nextjs-component-create LessonForm client
/nextjs-component-create LessonContentDisplay server
```

#### `/nextjs-route-create [route]`
Create App Router pages with proper structure:
```
/nextjs-route-create lessons/[id] dynamic
/nextjs-route-create /
```

#### `/nextjs-server-action [name]`
Create Server Actions (primarily for triggering Inngest jobs):
```
/nextjs-server-action createLesson
/nextjs-server-action importPhrases
```

#### `/zustand-store-create [name] [features]`
Create type-safe Zustand stores:
```
/zustand-store-create lessonStatus persist,devtools
```

#### `/prisma-schema-update [model] [operation]`
Update database schema:
```
/prisma-schema-update Lesson create
/prisma-schema-update LessonContent add-relation
```

#### `/inngest-function-create [name]`
**NEW: Generate Inngest background functions**:
```
/inngest-function-create generateLessonContent
/inngest-function-create generateAudio
```

### PRP Commands

#### `/prp-base-create [feature]`
Generate comprehensive PRPs with research:
```
/prp-base-create generate-full-lesson
/prp-base-create mass-phrase-import
```

#### `/prp-base-execute [prp-file]`
Execute a PRP with validation:
```
/prp-base-execute PRPs/generate-full-lesson.md
```

## 📋 PRP Workflow

### 1. Create a PRP
```bash
# Using Claude Code
/prp-base-create generate-audio-for-lesson

# Or manually from template
cp PRPs/templates/prp_base_nextjs.md PRPs/my-feature.md
```

### 2. Execute the PRP
```bash
# Interactive mode (recommended)
npm run prp:run --prp my-feature --interactive

# Or with Claude Code
/prp-base-execute PRPs/my-feature.md
```

### 3. Validation Loop
Each PRP includes validation gates:
```bash
# Level 1: Syntax & Types
npm run type-check && npm run lint

# Level 2: Tests
npm test

# Level 3: Build
npm run build

# Level 4: E2E
npm run test:e2e

# Level 5: Performance
npm run lighthouse
```

## 🏗 Common Patterns

### Server vs Client Components

```typescript
// Server Component (default)
// app/page.tsx
export default async function Page() {
  const data = await prisma.lesson.findMany()
  return <LessonList lessons={data} />
}

// Client Component (only when needed)
// 'use client'
// components/interactive.tsx
export function Interactive() {
  const [state, setState] = useState()
  // Needs interactivity
}
```

### Server Actions (triggering Inngest)

```typescript
'use server'

import { inngest } from '@/inngest/client'

export async function createLesson(formData: FormData) {
  const validated = schema.parse(Object.fromEntries(formData))
  const lesson = await prisma.lesson.create({ data: validated })
  
  await inngest.send({
    name: 'lesson.generate.requested',
    data: { lessonId: lesson.id, title: lesson.title, languageId: lesson.languageId }
  })

  revalidatePath('/lessons')
  return { success: true, data: lesson }
}
```

### Inngest Background Functions

```typescript
// inngest/functions/generateLessonContent.ts
import { inngest } from '@/inngest/client'

export const generateLessonContent = inngest.createFunction(
  { id: 'generate-lesson-content' },
  { event: 'lesson.generate.requested' },
  async ({ event, step }) => {
    const { lessonId, title, languageId } = event.data
    // ... generate content using LLMs ...
    await step.sendEvent('lesson.content.generated', { lessonId, content: '...' })
    return { message: 'Content generated' }
  }
)
```

## 🧪 Testing

```bash
# Unit tests
npm test

# Component tests
npm run test:ui

# E2E tests
npm run test:e2e

# E2E with UI
npm run test:e2e:ui

# Inngest Function tests (via Inngest Dev Server)
npm run inngest:dev
```

## 📊 Performance

Monitor Core Web Vitals:
```bash
npm run lighthouse
```

Target scores:
- Performance: > 90
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## 🔒 Security Best Practices

1.  **Environment Variables**: Never commit `.env` files.
2.  **Input Validation**: Always use Zod schemas.
3.  **Rate Limiting**: Use Upstash for API protection (for public-facing endpoints).
4.  **CORS**: Configure properly for production.
5.  **Inngest Security**: Ensure Inngest keys are secure and functions are properly authenticated.

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
```dockerfile
FROM node:20-alpine
# See Dockerfile for full configuration
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Zustand Documentation](https://zustand-demo.pmnd.rs)
- [Inngest Documentation](https://www.inngest.com/docs)

## 🤝 Contributing

1.  Use `/prp-base-create` for new features.
2.  Follow the validation loop.
3.  Ensure all tests pass.
4.  Use `/smart-commit` for commits.

## 🔌 Adapters (Universal Abstractions)

Start without external services, then switch via environment variables when needed.

- Jobs (background events)
  - Port: `ports/jobs.ts`
  - Adapters: `adapters/jobs/noop.ts`, `adapters/jobs/inngest.ts`
  - Factory: `lib/jobs.ts`
  - Env: `JOB_ADAPTER=noop|inngest`, `INNGEST_APP_ID`, `INNGEST_EVENT_KEY`
  - Usage: `import { jobs } from '@/lib/jobs'; await jobs.send({ name: 'event.name', data })`

- Storage (files/blob)
  - Port: `ports/storage.ts`
  - Adapters: `adapters/storage/noop.ts`, `adapters/storage/fs.ts`
  - Factory: `lib/storage.ts`
  - Env: `STORAGE_ADAPTER=noop|fs`
  - Usage: `import { storage } from '@/lib/storage'; await storage.put({ key, content })`

Defaults in `.env.example` use `noop` so the app runs out‑of‑the‑box. Switch adapters by editing `.env`.

## Examples

-   `PRPs/templates/prp_base_nextjs.md` — Base PRP for features (domain‑agnostic)
-   `PRPs/templates/prp_component_nextjs.md` — Component PRP template
-   `PRPs/templates/prp_api_nextjs.md` — API/Server Actions PRP template

## Quick Commands Reference

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Production build
npm run start              # Start production server

# Database (optional)
npm run prisma:migrate     # Run migrations
npm run prisma:studio      # Open Prisma Studio
npm run prisma:generate    # Generate client

# Quality
npm run lint               # Run ESLint
npm run type-check         # TypeScript check
npm run format             # Format code

# Testing
npm run test               # Run tests
npm run test:e2e           # E2E tests

# Inngest (optional)
npm run inngest:dev        # Start Inngest Dev Server

# PRP
npm run prp:run            # Execute PRPs
```

## Success Metrics

A successful Next.js PRP implementation will have:
- ✅ Zero TypeScript errors
- ✅ All tests passing
- ✅ Lighthouse scores > 90
- ✅ Proper error handling
- ✅ Optimistic UI updates
- ✅ Accessible components
- ✅ Secure Server Actions (triggering Inngest)
- ✅ Optimized database queries
- ✅ **All heavy tasks reliably processed by Inngest in the background.**

---
