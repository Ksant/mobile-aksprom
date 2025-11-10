# prp-base-create-fast [feature-name]

Generate a concise Product Requirement Prompt (PRP) quickly. Designed for well-defined tasks with clear requirements. Skips interactive Q&A and goes straight to research and PRP generation.

## Process

### Phase 1: Research & Analysis (Parallel Execution)

**Codebase Analysis** (via subagents):
- Search for similar components/patterns in the codebase
- Review architecture boundaries (client/server, frontend/backend, module/service)
- Review current data models/schema (if applicable)
- Examine UI component library/design system usage (if applicable)
- Check state management patterns (if applicable)

**External Research** (via web search and documentation):
- Framework/library best practices
- Data modeling and query optimization patterns (DB/ORM if applicable)
- UI library/design system examples
- Performance optimization techniques
- Accessibility requirements

### Phase 2: PRP Generation

Creates a concise PRP with these sections:

1. **Goal & Why**
   - Clear feature description
   - Business value and user impact
   - Performance targets (if relevant)

2. **Technical Requirements**
   - Architecture boundaries and responsibilities
   - Data fetching/communication strategy (APIs, RPC, messaging)
   - State management approach (if required)
   - Data model/schema changes (if needed)

3. **Context Collection**
   - Framework/library documentation links
   - Database/ORM schema examples (if used)
   - UI component library/design system references (if used)
   - Existing codebase patterns

4. **Implementation Blueprint**
   ```yaml
   Task 1 - Data Model/Schema (if needed):
     - UPDATE schema definitions (database/ORM/migrations)
     - RUN migration or apply schema changes

   Task 2 - Backend/Server (if applicable):
     - CREATE endpoints/handlers/services
     - ADD data-access integrations

   Task 3 - Frontend/Client (if applicable):
     - CREATE UI components
     - WIRE up state management (if needed)
     - INTEGRATE with APIs/actions

   Task 4 - Background Processing (if needed):
     - CREATE jobs/workers/queues
     - ADD progress tracking

   Task 5 - UI & Accessibility:
     - APPLY design system/components
     - ENSURE responsiveness and accessibility
   ```

5. **Validation Gates**
   Use your project's scripts (prefer npm). Example:
   ```bash
   # Level 1: Type Safety (if applicable)
   npm run type-check
   npm run lint

   # Level 2: Tests
   npm run test
   
   # Level 3: Build/Package
   npm run build

   # Level 4: Performance/Quality (optional)
   npm run performance
   ```

6. **Success Criteria**
   - No type errors (if typed language)
   - Tests passing (unit/integration/E2E as applicable)
   - Performance and accessibility targets met (if defined)

### Phase 3: Confidence Note

Provide a brief confidence score (1-10) and risks.

## Examples

- `/prp-base-create-fast user-authentication`
- `/prp-base-create-fast dashboard-analytics`
- `/prp-base-create-fast shopping-cart`

## Output

Saves to: `PRPs/[feature-name].md`

The PRP includes:
- Implementation blueprint
- Documentation links
- Codebase examples (if any)
- Validation commands

## Next Steps

After PRP creation:
1. Review the generated PRP
2. Add any project-specific requirements
3. Execute with `/prp-base-execute PRPs/[feature-name].md`

## Quality Indicators

A high-quality PRP (fast) will have:
- ✅ Clear scope and minimal ambiguity
- ✅ Solid architecture boundaries
- ✅ Concrete blueprint steps
- ✅ Runnable validation commands aligned with project tooling


