# nextjs-component-create [component-name] [type: "server"|"client"|"ui"]

Create a new Next.js component following best practices and project conventions. Automatically determines whether to use Server or Client components based on requirements.

## Process

1. **Analyze component requirements**:
   - Determine if component needs interactivity (client)
   - Check if it can be server-rendered (default)
   - Identify if it's a reusable UI component

2. **For UI components** (type="ui"):
   - Create in `components/ui/` directory
   - Follow shadcn/ui patterns
   - Include proper TypeScript types
   - Add Tailwind classes with cn() utility
   - Export from components/ui/index.ts

3. **For feature components**:
   - Server Components by default (no 'use client')
   - Add 'use client' only if needed for:
     - useState, useEffect, or other hooks
     - Event handlers (onClick, onChange, etc.)
     - Browser-only APIs
     - Third-party client libraries

4. **Component structure**:
   ```typescript
   // Server Component (default)
   import { ComponentProps } from '@/types'
   
   export async function ComponentName({ prop }: ComponentProps) {
     // Can fetch data directly
     const data = await fetchData()
     
     return (
       <div className="...">
         {/* Component content */}
       </div>
     )
   }
   
   // Client Component (when needed)
   'use client'
   
   import { useState } from 'react'
   
   export function ComponentName() {
     const [state, setState] = useState()
     // Interactive logic
   }
   ```

5. **Add tests** if component has logic:
   - Create `ComponentName.test.tsx`
   - Use Vitest and Testing Library
   - Test user interactions and edge cases

6. **Update exports**:
   - Add to relevant index.ts files
   - Maintain clean import paths

## Examples

- `/nextjs-component-create UserProfile server` - Creates server component
- `/nextjs-component-create SearchBar client` - Creates interactive component
- `/nextjs-component-create Button ui` - Creates reusable UI component

## Validation

After creation:
1. Run `npm run type-check` to verify types
2. Run `npm run lint` to check code style
3. Ensure component renders without errors
