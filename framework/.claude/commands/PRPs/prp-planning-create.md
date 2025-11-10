# prp-planning-create [planning-name]

Create a comprehensive planning document (PRD-style) that captures the full vision, requirements, and implementation strategy for a Next.js feature or system. This document becomes the north star for development, including visual documentation via Mermaid diagrams and thorough market/user research.

## Process

### Phase 1: Initial Research & Analysis

**Domain Research** (via web search):
- Current industry best practices for the feature
- Competitor implementations and user feedback
- Technical articles and documentation
- Next.js ecosystem solutions
- Performance benchmarks and patterns

**User Story Development**:
- Who are the users? (personas)
- What are their pain points?
- What are their goals?
- How does this feature solve their problems?

**Technical Feasibility**:
- Available Next.js patterns (App Router, Server Components, etc.)
- Required integrations
- Performance implications
- Security considerations

### Phase 2: Document Creation

Creates a comprehensive planning document with:

1. **Executive Summary**
   - Vision and goals
   - Key stakeholders
   - Success metrics
   - Timeline estimates

2. **User Stories & Requirements**
   ```
   As a [user type]
   I want to [action]
   So that [benefit]
   
   Acceptance Criteria:
   - [ ] Specific measurable outcome
   - [ ] User-visible behavior
   - [ ] Performance requirement
   ```

3. **Visual Documentation** (Mermaid diagrams)
   - System architecture diagrams
   - User flow diagrams
   - Data flow visualization
   - Component hierarchy
   - State management flow

4. **Technical Architecture**
   - High-level system design
   - Technology choices with rationale
   - API design
   - Database schema
   - Security architecture
   - Server vs Client component decisions

5. **Implementation Strategy**
   - Phased approach
   - MVP definition
   - Dependencies and blockers
   - Risk mitigation
   - Testing strategy
   - Next.js specific considerations (ISR, SSG, RSC)

6. **Success Metrics**
   - KPIs and how to measure them
   - Performance budgets
   - User satisfaction metrics
   - Technical debt considerations

### Phase 3: Output Structure

The planning document includes:

```markdown
# [Feature Name] Planning Document

## Executive Summary
[High-level overview]

## Vision & Goals
[What we're building and why]

## User Research
[User needs and pain points]

## Architecture Overview
[Mermaid diagram of system architecture]

## User Flows
[Mermaid sequence diagrams]

## Technical Specification
- Technology stack decisions
- API design
- Database schema
- Server Components vs Client Components
- Caching strategy

## Implementation Phases
Phase 1: [MVP - 2 weeks]
Phase 2: [Enhanced features - 3 weeks]
Phase 3: [Polish and optimization - 1 week]

## Risks & Mitigations
[Potential issues and solutions]

## Success Metrics
[How we measure success]

## Open Questions
[Things to be decided]
```

## Examples

- `/prp-planning-create user-dashboard` - Comprehensive dashboard planning
- `/prp-planning-create e-commerce-checkout` - Full checkout flow planning
- `/prp-planning-create real-time-collaboration` - Collaboration feature planning

## Output

Saves to: `PRPs/planning/[planning-name].md`

The document serves as:
- Alignment tool for stakeholders
- Reference during development
- Source for creating implementation PRPs
- Documentation for future maintenance

## Quality Checklist

The planning document should have:
- ✅ Clear vision and goals
- ✅ Detailed user stories
- ✅ Visual diagrams for clarity
- ✅ Technical decisions justified
- ✅ Phased implementation plan
- ✅ Measurable success criteria
- ✅ Risk analysis
- ✅ TypeScript interfaces defined
- ✅ Database schemas (Prisma/Drizzle)
- ✅ Performance considerations

## Next Steps

After planning creation:
1. Review with stakeholders
2. Refine based on feedback
3. Create implementation PRPs from the plan
4. Use `/prp-base-create` for detailed feature PRPs
5. Track progress against phases