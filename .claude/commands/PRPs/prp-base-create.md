# prp-base-create [feature-name]

Generate a comprehensive Product Requirement Prompt (PRP) for Next.js feature implementation with interactive requirement gathering. This command uses an interactive questioning approach to ensure all necessary details are collected before creating a rich-context PRP that enables one-pass implementation success.

## Interactive Process

### Phase 1: Initial Analysis & Question Generation

**Feature Understanding**:
- Analyze the provided feature name/description
- Identify ambiguities and knowledge gaps
- Generate focused clarifying questions
- Ask questions ONE at a time for better clarity

**Question Types**:
- **Purpose & Scope**: "What specific problem does this feature solve?"
- **User Context**: "Who will be the primary users of this feature?"
- **Technical Complexity**: "Does this require database changes, background processing, or API integrations?"
- **UI/UX Requirements**: "What are the key user interactions and states to handle?"
- **Integration Points**: "How does this connect with existing features?"

**Interactive Guidelines**:
- Ask ONE question at a time
- Wait for user response before proceeding
- Build context progressively
- No limit on number of questions
- Continue until all ambiguities are resolved
- Confirm understanding before moving to PRP generation

### Phase 2: Context-Driven Research (After Requirements Clear)

**Codebase Analysis** (via subagents):
- Search for similar components/patterns in the codebase
- Analyze existing Server Components vs Client Components usage
- Review current Prisma schema and data models
- Examine shadcn/ui component usage patterns
- Check Zustand stores for state management patterns

**External Research** (via web search and documentation):
- Next.js 15 App Router best practices
- Prisma query optimization patterns
- shadcn/ui component examples
- Performance optimization techniques
- Accessibility requirements

### Phase 3: Enhanced PRP Generation

Creates a comprehensive PRP with these sections based on gathered requirements:

1. **Goal & Why**
   - Clear feature description (from user responses)
   - Business value and user impact (clarified through questions)
   - Performance targets (Core Web Vitals)

2. **Technical Requirements**
   - Server vs Client component decisions (based on interactivity needs)
   - Data fetching strategy (Server Components, Server Actions)
   - State management approach (Zustand for client state)
   - Database schema changes (if identified through questions)
   - Background processing needs (Inngest integration if required)

3. **Context Collection**
   - Next.js documentation links
   - Prisma schema examples
   - shadcn/ui component references
   - Existing codebase patterns
   - Common gotchas and edge cases

4. **Implementation Blueprint**
   ```yaml
   Task 1 - Database Schema (if needed):
     - UPDATE prisma/schema.prisma
     - RUN npm run prisma:migrate

   Task 2 - Server Components:
     - CREATE app/[feature]/page.tsx
     - ADD data fetching with Prisma
     - IMPLEMENT loading.tsx

   Task 3 - Client Interactivity (if needed):
     - CREATE interactive components
     - ADD Zustand store if needed
     - IMPLEMENT Server Actions

   Task 4 - Background Processing (if needed):
     - CREATE Inngest functions
     - ADD progress tracking
     - IMPLEMENT job status UI

   Task 5 - UI Components:
     - USE shadcn/ui components
     - ADD responsive design
     - ENSURE accessibility
   ```

5. **Validation Gates**
   ```bash
   # Level 1: Type Safety
   npm run type-check
   npm run lint

   # Level 2: Tests
   npm run test
   npm run test:e2e

   # Level 3: Build
   npm run build

   # Level 4: Performance
   npm run lighthouse
   ```

6. **Success Criteria** (tailored to specific requirements)
   - All TypeScript errors resolved
   - Tests passing (unit, integration, E2E)
   - Lighthouse scores meet targets
   - Accessibility audit passes
   - Feature-specific acceptance criteria (from user input)

### Phase 4: Confidence Assessment & Iteration

Provides a confidence score (1-10) based on:
- Clarity of gathered requirements
- Complexity of the feature
- Available context and examples
- Existing patterns in codebase

**If confidence is low (<7)**: Ask additional clarifying questions
**If confidence is high (8+)**: Proceed with PRP generation

## Example Interactive Flow

```
User: /prp-base-create user-dashboard

Claude: ❓ What specific information should this dashboard display for users?

User: User activity, recent documents, and system notifications

Claude: ❓ Who are the primary users of this dashboard - regular users, admins, or both?

User: Regular users only, admins have their own dashboard

Claude: ❓ Should this dashboard update in real-time or is static data on page load sufficient?

User: Static data is fine, but should refresh when user navigates back

Claude: ❓ Are there any specific performance requirements, like loading time targets?

User: Should load quickly, under 2 seconds

Claude: ✅ Perfect! I now have enough context to create a comprehensive PRP.
Generating detailed implementation plan for a user dashboard with:
- User activity display
- Recent documents list
- System notifications
- Optimized for regular users
- Static data with navigation refresh
- <2 second load time target

[Proceeds to generate detailed PRP]
```

## Question Generation Strategy

### Smart Question Triggers

**Vague Feature Names**:
- "dashboard" → Ask about specific content and user type
- "management" → Ask about CRUD operations and data scope
- "integration" → Ask about systems and data flow
- "optimization" → Ask about performance targets and metrics

**Missing Context Indicators**:
- No user type mentioned → Ask about target users
- No data source mentioned → Ask about data requirements
- No interaction mentioned → Ask about user actions
- No complexity indication → Ask about technical requirements

**Follow-up Question Patterns**:
- Initial answer too broad → Ask for specific examples
- Technical terms used → Verify technical complexity
- Multiple features mentioned → Prioritize and scope
- Integration mentioned → Ask about external dependencies

## Output

Saves to: `PRPs/[feature-name].md`

The PRP includes:
- Complete implementation blueprint (based on gathered requirements)
- All necessary documentation links
- Code examples from the codebase
- Validation commands
- Troubleshooting guide
- Feature-specific acceptance criteria

## Next Steps

After PRP creation:
1. Review the generated PRP with user
2. Add any final project-specific requirements
3. Execute with `/prp-base-execute PRPs/[feature-name].md`

## Quality Indicators

A high-quality interactive PRP will have:
- ✅ Clear requirements gathered through questions
- ✅ Specific Next.js 15 patterns
- ✅ Clear Server/Client component boundaries
- ✅ Prisma schema with relations
- ✅ shadcn/ui component usage
- ✅ Performance optimization strategies
- ✅ Executable validation commands
- ✅ Feature-specific success criteria
- ✅ Confidence score 8+ before generation

## Interactive Guidelines

**Question Quality**:
- One question at a time
- Specific and actionable
- Build on previous answers
- Avoid technical jargon unless user demonstrates technical knowledge
- Focus on business requirements first, technical details second

**When to Stop Questioning**:
- User requirements are clear and specific
- Technical approach is determinable
- Success criteria can be defined
- Implementation scope is bounded
- Confidence score reaches 8+

**Never Assume**:
- User's technical knowledge level
- Feature complexity without confirmation
- Integration requirements
- Performance expectations
- User types and roles
