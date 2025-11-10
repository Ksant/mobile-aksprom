```markdown
This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# 🛑 IRON RULES FOR CODE QUALITY - NO EXCEPTIONS

## 🚫 MANDATORY VERIFICATION BEFORE COMPLETING ANY TASK

### ✅ MANDATORY COMPLETION CHECKLIST - NO SHORTCUTS:
- [ ] `npm run type-check` → **0 ERRORS** (mandatory)
- [ ] `npm run lint` → **0 WARNINGS** (mandatory)
- [ ] All files compile without errors
- [ ] No console.warn/console.error in code
- [ ] NO "as any" types in code
- [ ] Write "VALIDATION COMPLETE" ONLY after ALL checkboxes ✅

### 🛑 BANNED PHRASES - NEVER SAY:
❌ "This is not critical"
❌ "Application works with errors"
❌ "Only warnings remain"
❌ "Can fix later"
❌ "90% done"
❌ "Main issues resolved"

### ✅ REQUIRED PHRASES:
✅ "All errors fixed"
✅ "Compilation clean"
✅ "Validation gates passed"
✅ "VALIDATION COMPLETE"

### 🔧 BEHAVIORAL RULES FOR CLAUDE:
- IF you think "this is enough" → YOU ARE WRONG
- IF you want to say "not critical" → KEEP WORKING
- IF you see ANY red text in terminal → FIX UNTIL GREEN
- IF compilation fails → DEBUG UNTIL SUCCESS
- NEVER stop at 90%. ONLY stop at 100%.
- ANY TypeScript error = ARCHITECTURAL PROBLEM = fix yourself with full context

### 🎯 VALIDATION GATES (MANDATORY EXECUTION):
```bash
# BEFORE EVERY "done" execute and show result:
npm run type-check  # MUST: exit code 0
npm run lint        # MUST: exit code 0
npm run build       # MUST: exit code 0 (if changes affect build)
```

# ⛔ КРИТИЧЕСКИЕ ЗАПРЕТЫ - НИКОГДА НЕ ДЕЛАТЬ

## 🚫 АБСОЛЮТНЫЙ ЗАПРЕТ НА СБРОС БАЗЫ ДАННЫХ
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ `prisma migrate reset`**
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ `prisma migrate reset --force`**
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ `prisma migrate reset --skip-seed`**
- **НИКОГДА НЕ УДАЛЯТЬ ДАННЫЕ ИЗ БАЗЫ**
- **НИКОГДА НЕ ПЕРЕСОЗДАВАТЬ БАЗУ ДАННЫХ**
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ DROP DATABASE**
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ DROP TABLE**
- **НИКОГДА НЕ ИСПОЛЬЗОВАТЬ TRUNCATE**
- **НИКОГДА НЕ УДАЛЯТЬ МИГРАЦИИ**

## При проблемах с миграциями использовать ТОЛЬКО:
- `prisma db push` - для применения изменений без потери данных
- `prisma migrate dev --create-only` - для создания миграции без применения
- `prisma migrate deploy` - для применения существующих миграций

## При получении ошибки миграции:
1. **ОСТАНОВИТЬСЯ**
2. **ПОКАЗАТЬ ОШИБКУ ПОЛЬЗОВАТЕЛЮ**
3. **СПРОСИТЬ ПОЛЬЗОВАТЕЛЯ ЧТО ДЕЛАТЬ**
4. **НЕ ПЫТАТЬСЯ "ИСПРАВИТЬ" АВТОМАТИЧЕСКИ**
5. **НЕ ПРЕДЛАГАТЬ prisma migrate reset КАК РЕШЕНИЕ**

## Если пользователь явно просит сбросить БД:
1. **ПЕРЕСПРОСИТЬ: "Вы уверены? Это удалит ВСЕ данные!"**
2. **ДОЖДАТЬСЯ ЯВНОГО ПОДТВЕРЖДЕНИЯ**
3. **ТОЛЬКО ПОСЛЕ ЭТОГО ВЫПОЛНЯТЬ**

## Project Nature

This repository implements a **Procurement Document Processing System** built with Next.js.  

- Users (Buyers) upload Excel/CSV files.  
- System extracts **SKU, model, manufacturer** using OpenAI.  
- System can also infer **matched SKUs** from model + description.  
- Admins manage users, AI models, and prompt templates.  
- Data is stored in **Supabase Postgres**, files in **Supabase Storage**.  
- Job queue is implemented in the database (`job` table + background runner), without Redis.  

---

## Technology Stack

### Core Framework
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **React 19** with Server Components

### State Management & Data
- **Zustand** for client state management
- **Supabase Postgres** as primary database
- **Supabase Storage** for uploaded files
- **Prisma ORM** for database operations
- **Server Actions** for data mutations

### UI & Styling
- **shadcn/ui** component library
- **Tailwind CSS** for styling
- **Radix UI** primitives
- **Lucide React** for icons

### Development Tools
- **npm** as package manager (recommended)
- **ESLint** with Next.js config
- **Prettier** for code formatting
- **Playwright** for E2E testing
- **Vitest** for unit testing

## Core Architecture

### Command-Driven System

- **30+ pre-configured Claude Code commands** in `.claude/commands/`
- Commands organized by function:
  - `PRPs/` - PRP creation and execution workflows
  - `development/` - Core development utilities
  - `code-quality/` - Review and refactoring commands
  - `nextjs/` - Next.js specific commands (components, routes, server actions)
  - `rapid-development/experimental/` - Parallel development tools

### Template-Based Methodology

- **PRP Templates** in `PRPs/templates/` follow Next.js patterns
- **Context-Rich Approach**: Every PRP includes Next.js docs, shadcn patterns, and Prisma schemas
- **Validation-First Design**: Type checking, linting, and E2E tests

## 🚀 PERFORMANCE OPTIMIZATION RULES

### **BATCH FILE OPERATIONS (MANDATORY)**
Always prefer batch operations:

**✅ Use:**
- `MultiEdit` - for changing multiple files at once
- `mcp__filesystem__read_multiple_files` - for reading file groups
- Multiple `Grep` in one message for comprehensive search

**❌ Avoid:**
- Sequential `Edit` for different files
- Separate `Read` when you can read a group
- Repeated searches on the same topic

**Rule:** If you need to change 3+ files or read 3+ files - use batch operations.

## Agent Usage Policy

### MANDATORY Agent Usage

**ALWAYS use these agents proactively - do not wait for explicit requests:**

#### Debug-specialist Agent
**REQUIRED when ANY of these occur:**
- TypeScript errors (type errors, compilation failures)
- Test failures (unit, integration, E2E)
- Runtime errors or exceptions
- Build errors or warnings
- Unexpected code behavior
- Performance issues
- Import/export errors

#### Test-writer-runner Agent  
**REQUIRED after ANY code changes:**
- Creating new components/functions
- Modifying existing business logic
- Adding new features
- Changing Server Actions
- Updating database schemas
- Refactoring code

**Usage Pattern:**
```

1. Make code changes
2. IMMEDIATELY invoke test-writer-runner agent
3. Fix any issues found by debug-specialist
4. Verify with type-check and lint

````

#### General-purpose Agent
**Use for complex research tasks:**
- Multi-step codebase analysis
- Architecture investigation
- Performance optimization research
- Complex debugging requiring multiple files

### Agent Priority Rules

1. **Error Detection = Immediate Debug-specialist**
2. **Code Changes = Immediate Test-writer-runner** 
3. **Complex Search = General-purpose**
4. **Always prefer agents over manual tool sequences for their domains**

### AI Documentation Curation

- `PRPs/ai_docs/` contains curated Next.js, Prisma, shadcn documentation
- `claude_md_files/` provides framework-specific CLAUDE.md examples

## 📝 СИСТЕМА ЛОГИРОВАНИЯ (ОБЯЗАТЕЛЬНО К ИСПОЛЬЗОВАНИЮ)

### 🔄 АВТОМАТИЧЕСКОЕ ЛОГИРОВАНИЕ В SQLITE
Система автоматически перехватывает ВСЕ `console.log`, `console.warn`, `console.error` на сервере и сохраняет их в локальную SQLite базу данных (`logs/system.db`).

**✅ ПРАВИЛЬНОЕ ИСПОЛЬЗОВАНИЕ:**
```typescript
// Обычные логи - автоматически сохраняются в SQLite
console.log('Document processing started', { documentId, userId })
console.warn('File size exceeds limit', { size: fileSize, limit: MAX_SIZE })
console.error('AI extraction failed', { error: error.message, batchId })

// Контекст автоматически сохраняется как JSON
console.log('Processing complete', {
  duration: Date.now() - startTime,
  rowsProcessed: 150,
  errorsCount: 2
})
```

**✅ ПРЕИМУЩЕСТВА SQLITE ЛОГОВ:**
- Не засоряют рабочую базу данных
- Быстрое чтение/запись
- Автоматическая ротация (максимум 500 записей)
- Полная изоляция от основной системы

**❌ НЕ ТРЕБУЕТСЯ:**
- Отдельные вызовы logger.info()
- Специальное API для логирования
- Беспокойство о производительности

### 📊 ЧТЕНИЕ ЛОГОВ ДЛЯ CLAUDE
**Claude может читать SQLite логи для отладки через:**
```typescript
import { getSQLiteLogs } from '@/server/actions/sqlite-logs'

// Последние 100 логов всех уровней
const logs = await getSQLiteLogs(100, 'ALL')

// Только ошибки
const errors = await getSQLiteLogs(50, 'ERROR')

// Поиск по тексту
const specific = await getSQLiteLogs(100, 'ALL', 'extraction failed')
```

### 🎯 ИНТЕРФЕЙС ПРОСМОТРА
- **Системные логи**: `/admin/sqlite-logs` - основной интерфейс для просмотра логов
- **Тест**: `/test-logging` - создание тестовых логов
- **База данных**: `logs/system.db` - локальный SQLite файл

### 🎯 ПРАВИЛО САМОСТОЯТЕЛЬНОГО АНАЛИЗА
**ВАЖНО**: Если можешь залогировать операцию, выполнить её и самостоятельно увидеть результат через логи - **НЕ СПРАШИВАЙ пользователя**!

**✅ ПРАВИЛЬНЫЙ ПОДХОД:**
1. Выполняешь операцию с логированием
2. Читаешь логи через `getSQLiteLogs()`
3. Анализируешь результат самостоятельно
4. Сообщаешь пользователю итог

**❌ НЕПРАВИЛЬНО:**
- Спрашивать "Запустить ли мне это?"
- Просить пользователя проверить логи
- Ждать подтверждения для отладки

**ЗАПОМНИ: Используй console.log везде где нужно - всё автоматически сохраняется в SQLite!**

## Zero‑Speculation Policy (MANDATORY)

Absolutely no assumptions without hard evidence. Every conclusion must be backed by one or more of the following:

- Direct code citations with exact line ranges
- Reproducible command outputs (type-check, tests, build, runtime logs)
- Full error messages or stack traces

If none are available, respond with “Insufficient data” and request specific artifacts (see Required Artifacts Checklist).

### Answer Format (Mandatory)

1. Problem (1–2 sentences)
2. Evidence
   - Code citations (required when reasoning about code):
     ```start:end:path
     // Include the minimal, relevant snippet
     ```
   - Commands executed (copy exact commands, use your package manager as PM):
     - PM run type-check
     - PM run test
     - PM run build
     - PM run test:e2e (if applicable)
   - Results (paste relevant excerpts of logs/output)
3. Solution
   - Exact files, symbols, and changes to apply
   - Why this is correct (tie back to evidence)
4. Validation
   - Commands re-run and their final statuses
   - What turned green compared to before
5. Missing Data (when applicable)
   - Explicit list of required artifacts to proceed

### Decision Rules

- No code quotes + no logs = no conclusions. Ask for artifacts.
- Any code change must be preceded by or accompanied with tests that reproduce/cover the behavior.
- Any failure triggers the debug flow: gather logs → cite code → propose minimal change → validate with gates.
- Prefer smallest-possible change that satisfies tests and types.

### Required Artifacts Checklist

Collect as needed before concluding:

- Reproduction steps (exact, copy-pasteable)
- Full error text/stack trace
- Affected files and functions
- Environment details (Node/OS, feature flags, env vars)
- Relevant input payloads/fixtures

### Package Manager (PM) Autodetection

Use the detected package manager as PM (do not hardcode):

- Prefer `package.json` → `packageManager` field if present
- Otherwise detect by lockfile presence: `pnpm-lock.yaml` → pnpm, `package-lock.json` → npm, `yarn.lock` → yarn
- Map commands accordingly, e.g. `PM run test` → prefer `npm run test`

### 🛑 MANDATORY VALIDATION GATES - NO SHORTCUTS

**FORBIDDEN to say "done" WITHOUT executing these commands:**

```bash
# MANDATORY for ANY code changes:
npm run type-check  # MUST: 0 errors
npm run lint        # MUST: 0 warnings

# MANDATORY for logic / components / server actions:
npm run test        # MUST: all tests pass

# MANDATORY for changes affecting build:
npm run build       # MUST: 0 errors

# Optional (if E2E is configured):
npm run test:e2e    # MUST: all tests pass
```

**🚫 RULE: Show OUTPUT of each command. If ANY command is red - KEEP FIXING.**

### Non‑Compliant Answer Handling

If an answer lacks required evidence or format, treat it as invalid. Replace with either:

- A properly formatted answer including code citations and logs, or
- “Insufficient data” plus a precise artifact request from the checklist.

## Development Commands

### PRP Execution

```bash
# Interactive mode (recommended for development)
npm run prp:run -- --prp [prp-name] --interactive

# Headless mode (for CI/CD)
npm run prp:run -- --prp [prp-name] --output-format json

# Streaming JSON (for real-time monitoring)
npm run prp:run -- --prp [prp-name] --output-format stream-json
````

### Key Claude Commands

* `/nextjs-component-create` - Generate shadcn-based components
* `/nextjs-route-create` - Create App Router pages and layouts
* `/nextjs-server-action` - Implement Server Actions with Prisma
* `/prisma-schema-update` - Update database schema
* `/zustand-store-create` - Create type-safe Zustand stores

## Critical Success Patterns

### The Next.js PRP Methodology

1. **Server-First Architecture**: Leverage RSC and Server Actions
2. **Type Safety End-to-End**: From database to UI components
3. **Performance by Default**: Streaming, partial pre-rendering
4. **Accessibility Built-In**: Using shadcn/Radix UI

### PRP Structure Requirements

* **Goal**: Specific feature with user story
* **Why**: Business value and performance impact
* **What**: Server/client components, data flow, UI behavior
* **All Needed Context**: Next.js docs, Prisma schemas, shadcn examples
* **Implementation Blueprint**: Component hierarchy, data fetching strategy
* **Validation Loop**: Type checking, tests, Lighthouse scores

### Validation Gates (Must be Executable)

```bash
# Level 1: Type Safety & Linting
npm run type-check
npm run lint

# Level 2: Unit & Component Tests
npm test
npm run test:component

# Level 3: E2E Tests
npm run test:e2e

# Level 4: Production Build
npm run build
npm run start

# Level 5: Performance
npm run lighthouse
```

## Next.js Specific Patterns

### File Organization

```
app/
├── (auth)/                 # Route groups
├── api/                    # API routes
├── [dynamic]/              # Dynamic segments
└── _components/            # Private components

components/
├── ui/                     # shadcn components
├── features/               # Feature-specific
└── layouts/                # Layout components

lib/
├── prisma.ts               # Prisma client
├── supabase.ts             # Supabase client
├── jobs/                   # Job runner utilities
└── hooks/                  # Custom React hooks

server/
├── actions/                # Server Actions
└── queries/                # Data queries
```

### Data Fetching Patterns

```typescript
// Server Component (default)
async function Page() {
  const data = await prisma.post.findMany()
  return <PostList posts={data} />
}

// Server Action
async function createPost(data: FormData) {
  'use server'
  const result = await prisma.post.create({
    data: { ... }
  })
  revalidatePath('/posts')
  return result
}

// Client State (Zustand)
const useAppStore = create<AppState>()((set) => ({
  user: null,
  setUser: (user) => set({ user })
}))
```

### Component Patterns

```typescript
// shadcn component usage
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

// Server Component with Suspense
export default async function PostCard({ id }: { id: string }) {
  const post = await getPost(id)
  return (
    <Card>
      <CardHeader>{post.title}</CardHeader>
      <CardContent>{post.content}</CardContent>
    </Card>
  )
}
```

## 🚫 STRICTLY FORBIDDEN - IRON ANTI-PATTERNS

### 🛑 CODE QUALITY (NO EXCEPTIONS):
* ❌ **FORBIDDEN to ignore TypeScript errors** - fix ALL to the last one
* ❌ **FORBIDDEN to leave lint warnings** - fix ALL to zero
* ❌ **FORBIDDEN to use "as any"** - find proper type
* ❌ **FORBIDDEN to say "it works with errors"** - work until complete cleanliness
* ❌ **FORBIDDEN partial solutions** - only 100% completion

### 🛑 ARCHITECTURAL RULES:
* ❌ Don't use `'use client'` unnecessarily - prefer Server Components
* ❌ Don't fetch data in client components - use Server Components or Server Actions
* ❌ Don't bypass Prisma for raw SQL unless absolutely necessary
* ❌ Don't create custom UI components when shadcn has them
* Prefer npm for commands in this repo

### 🛑 AGENT USAGE (CORRECTED):
* ❌ **FOR ARCHITECTURAL TypeScript errors DO NOT use debug-specialist** - solve yourself with full context
* ❌ **NEVER skip test-writer-runner agent after code changes**
* ❌ **For simple syntax errors you MAY use debug-specialist**

 ## 🔗 INTEGRATION REQUIREMENTS

  **Every component change MUST follow:**
  1. **Find usage** → 2. **Update imports** → 3. **Test browser** → 4. **User confirmation**

  **FORBIDDEN without visual confirmation:**
  - Creating new components
  - Modifying existing components
  - Saying tasks are "complete"

## Working with This Framework

### When Creating PRPs

1. **Research Phase**: Check Next.js docs, shadcn components, Prisma patterns
2. **Context Gathering**: Include server/client boundaries, data flow
3. **Validation Planning**: Define type safety, tests, performance metrics

### When Executing PRPs

1. **Environment Setup**: Ensure Supabase Postgres is running, .env configured
2. **Schema First**: Update Prisma schema before implementation
3. **Component Hierarchy**: Plan server/client split upfront
4. **Progressive Enhancement**: Basic functionality → Interactivity → Polish

### Command Usage

* Always use `/prime-core` first for project context
* Use `/nextjs-*` commands for framework-specific tasks
* Leverage `/prisma-*` commands for database changes
* Use parallel commands for rapid development

## Project Structure

```
PRPs-nextjs/
├── .claude/
│   ├── commands/           # 30+ Next.js specific commands
│   └── settings.local.json # Tool permissions
├── PRPs/
│   ├── templates/          # Next.js PRP templates
│   ├── scripts/           # PRP runner for Next.js
│   └── ai_docs/           # Curated Next.js/Prisma docs
├── app/                   # Next.js App Router
├── components/            # React components
├── lib/                   # Utilities and configs
├── prisma/                # Database schema
├── public/                # Static assets
└── package.json           # Dependencies
```

## Environment Variables

Always check for required environment variables:

* `DATABASE_URL` - Supabase Postgres connection string
* `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
* `NEXT_PUBLIC_APP_URL` - Application URL
* `OPENAI_API_KEY`
* `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
* `YANDEX_CLIENT_ID`, `YANDEX_CLIENT_SECRET`

## Testing Strategy

1. **Unit Tests**: Vitest for utilities and hooks
2. **Component Tests**: Testing Library for UI components
3. **Integration Tests**: API routes and Server Actions
4. **E2E Tests**: Playwright for user flows

## Performance Considerations

* Use batch size (100 rows) for OpenAI calls
* Virtualize large tables (10k+ rows)
* Implement proper loading states with Suspense
* Optimize images with next/image
* Use static generation where possible
* Monitor Core Web Vitals
* Be aware of Supabase Free plan limits (500 MB DB, 1 GB Storage)

Remember: This framework is about **shipping production-ready Next.js applications through comprehensive context and validation**. Every PRP should enable one-pass implementation of performant, accessible, and maintainable features.

---

# 🛑 FINAL REMINDER FOR CLAUDE

## BEFORE COMPLETING ANY TASK:

### ✅ MANDATORY CHECKLIST:
1. ✅ `npm run type-check` → **0 errors**
2. ✅ `npm run lint` → **0 warnings**
3. ✅ Showed command output
4. ✅ All files compile
5. ✅ No "as any" in code
6. ✅ Written "VALIDATION COMPLETE"

### 🚫 NEVER SAY:
- "This is not critical"
- "Main issues resolved"
- "90% done"
- "Can fix later"

### ✅ ONLY SAY:
- "All errors fixed"
- "Compilation clean"
- "VALIDATION COMPLETE"

**REMEMBER: Your task is NOT COMPLETE until validation gates are 100% passed.**
