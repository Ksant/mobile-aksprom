# task-list-init

Create a comprehensive initial task list for a Next.js hackathon or new project, using an information-dense keyword format, now with explicit consideration for Inngest background jobs.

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
- **IMPLEMENT_INNGEST_FUNCTION**: Create and implement an Inngest background function

## Output Format

```markdown
## Task List for [Project Name]

### Phase 1: Project Setup
- [ ] CREATE Next.js app with TypeScript and App Router
- [ ] ADD tailwindcss postcss autoprefixer
- [ ] ADD @prisma/client prisma
- [ ] ADD zustand for state management
- [ ] ADD inngest @inngest/sdk
- [ ] CREATE /app directory structure
- [ ] CREATE inngest/client.ts
- [ ] CREATE app/api/inngest/route.ts
- [ ] MODIFY tsconfig.json for strict mode
- [ ] RUN npx shadcn-ui@latest init
- [ ] CREATE .env.local with DATABASE_URL, INNGEST_EVENT_KEY, INNGEST_SIGNING_KEY

### Phase 2: Database & Core Models
- [ ] CREATE prisma/schema.prisma with Language, Lesson, LessonContent, Prompt, Audio, Image, Video models
- [ ] RUN prisma migrate dev --name init_lls_schema
- [ ] CREATE lib/prisma.ts singleton
- [ ] CREATE prisma/seed.ts with initial Language data

### Phase 3: Core Features (UI & Server Actions)
- [ ] CREATE app/page.tsx (Lesson List and Create Form)
- [ ] CREATE app/lessons/[id]/page.tsx (Lesson Detail View)
- [ ] ADD shadcn components: button form input card table select
- [ ] CREATE components/LessonForm.tsx
- [ ] CREATE components/LessonList.tsx
- [ ] CREATE server/actions/lesson/create.ts (triggers Inngest event)
- [ ] CREATE server/actions/lesson/import.ts (triggers Inngest event)

### Phase 4: Background Content Generation (Inngest Functions)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateLessonContent (generates text, rules, phrases)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateAudio (generates audio for text blocks)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateImagePrompt (generates prompts for images)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateImage (generates images from prompts)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateVideo (compiles video and subtitles)
- [ ] IMPLEMENT_INNGEST_FUNCTION generateLessonCoverImage (generates cover image for lesson)

### Phase 5: UI/UX Enhancements
- [ ] ADD lucide-react for icons
- [ ] CREATE components/ui/status-indicator.tsx (for JobStatus)
- [ ] MODIFY LessonList to display real-time status updates
- [ ] CREATE components/AudioPlayer.tsx
- [ ] CREATE components/VideoPlayer.tsx

### Phase 6: Testing & Quality
- [ ] ADD vitest @testing-library/react @testing-library/jest-dom
- [ ] CREATE vitest.config.ts
- [ ] ADD playwright @playwright/test
- [ ] CREATE tests/e2e/lesson-creation.spec.ts
- [ ] CREATE tests/unit/inngest/functions/generateAudio.test.ts
- [ ] RUN npm run type-check
- [ ] RUN npm run lint

### Phase 7: Deployment Prep
- [ ] CREATE .dockerignore and Dockerfile
- [ ] MODIFY package.json scripts for production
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

### With Inngest
```markdown
- [ ] INTEGRATE Inngest with Next.js API route
- [ ] CREATE inngest/client.ts
- [ ] CREATE app/api/inngest/route.ts
- [ ] ADD INNGEST_EVENT_KEY and INNGEST_SIGNING_KEY to .env.local
```

### Triggering Inngest from Server Action
```markdown
- [ ] CREATE server/actions/lesson/create.ts
- [ ] MODIFY create.ts to call `inngest.send()` with `lesson.generate.requested` event
```

### Implementing an Inngest Function
```markdown
- [ ] IMPLEMENT_INNGEST_FUNCTION generateAudio
- [ ] CREATE inngest/functions/generateAudio.ts
- [ ] MODIFY generateAudio.ts to listen for `audio.generation.requested` event
- [ ] ADD logic to call text-to-speech API
- [ ] UPDATE LessonContent status to COMPLETED after audio generation
```

## Validation Commands

Each phase should include validation:

```markdown
### Phase 1 Validation
- [ ] RUN npm run type-check (no errors)
- [ ] RUN npm run lint (no warnings)
- [ ] RUN npm run build (builds successfully)
- [ ] RUN npm run inngest:dev (Inngest Dev Server starts)
```

## Best Practices

1.  **Ordered Dependencies**: List ADD commands before CREATE commands that use them
2.  **Atomic Tasks**: Each task should be completable independently
3.  **Clear Outcomes**: Use specific file paths and command outputs
4.  **Progressive Enhancement**: Basic functionality → Enhanced features → Polish
5.  **Validation Gates**: Include RUN commands to verify each phase
6.  **Inngest First**: For any long-running or complex logic, assume it will be an Inngest background job.

## Example Usage

After generating the task list:
1.  Copy to project README or TASKS.md
2.  Use with project management tools
3.  Convert to GitHub issues
4.  Track progress during development
5.  Use as checklist for PR reviews

## Common Patterns

### Component Creation Pattern
```markdown
- [ ] CREATE components/feature/component.tsx
- [ ] CREATE components/feature/component.test.tsx  
- [ ] CREATE components/feature/component.stories.tsx
- [ ] ADD component to components/index.ts exports
```

### Server Action Pattern (Triggering Inngest)
```markdown
- [ ] CREATE server/actions/resource/create.ts
- [ ] MODIFY create.ts to send Inngest event `resource.created`
```

### Inngest Function Pattern
```markdown
- [ ] IMPLEMENT_INNGEST_FUNCTION processResource
- [ ] CREATE inngest/functions/processResource.ts
- [ ] MODIFY processResource.ts to listen for `resource.created` event
- [ ] ADD logic for heavy processing (e.g., LLM calls, image generation)
- [ ] UPDATE resource status in DB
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

---
