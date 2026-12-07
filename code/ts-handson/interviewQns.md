# TypeScript: Interview Questions (Lead Software Engineer)

> Example answers are illustrative. Replace them with your own experience before the interview. Only use stories you can explain in depth.

---

## Part A: Core TypeScript Questions

### Types and Narrowing
- What is the difference between `any` and `unknown`?
- How do you narrow a type? Show an example with a type predicate.
- Difference between `interface` and `type`? When do you use each?
- What is structural typing? How is it different from nominal typing?
- What does `never` represent? Where is it useful?

**Real-life example:** An API returns `unknown` data. I write a type guard that checks the shape before using it, so an unexpected response shows a clear error instead of crashing later.

### Generics and Utility Types
- What problem do generics solve?
- What does `K extends keyof T` guarantee?
- `Partial` vs `Required`: when would you use each?
- Why use `Omit` for update payloads instead of writing a separate type?
- How would you write a generic `groupBy` function?

**Real-life example:** A reusable `Table<T>` component. The columns are typed against the row type, so a typo in a column key is a compile error instead of an empty cell.

### Discriminated Unions
- Why are discriminated unions better than `isLoading` and `isError` booleans?
- How does TypeScript narrow a union inside a `switch`?
- How do you make sure a `switch` handles every case?

**Real-life example:** A data-fetching state with `idle`, `loading`, `success`, and `error`. It's impossible to show stale data alongside an error, because each state only has the fields it needs.

**Exhaustiveness check:**
```ts
function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}
```

### Runtime Validation
- Why are TypeScript types not enough for API data?
- Where do you validate data in a frontend application?
- How do you keep a schema and its TypeScript type in sync?
- Zod or a hand-written type guard: how do you decide?
- What do you do when validation fails in production?

**Real-life example:** The backend renamed `price` to `unitPrice`. Without validation, the UI showed `₹undefined`. With a schema at the API boundary, the error was logged and the UI showed a safe fallback.

### Configuration and Strictness
- What does `"strict": true` enable? Which options does it cover?
- What is `noUncheckedIndexedAccess` and why does it matter?
- What is the difference between `allowJs` and `checkJs`?
- Should every project use strict mode? What about legacy code?

**Real-life example:** On a legacy project, we turned on strict mode per folder. New folders were strict from day one, and old folders moved over as we touched them.

---

## Part B: Migration and Architecture

### Q1: How would you migrate a large JavaScript codebase to TypeScript?
**Approach:**
1. Enable `allowJs` so both file types compile.
2. Start with leaf modules such as utilities, constants, and types.
3. Type module boundaries: exported functions and shared interfaces.
4. Add `.d.ts` files for untyped libraries.
5. Tighten strictness per area, then project-wide.
6. Track `any` with a lint rule and reduce it each sprint.

**Real-life example:** We migrated a 200-file app over about three months. The team agreed on a rule: any file you touch gets converted. Errors dropped by roughly 60 percent in the first quarter, and we tracked the `any` count on the team dashboard.

**Follow-ups:**
- How did you keep the team shipping during the migration?
- How did you handle libraries without type definitions?

### Q2: `@ts-ignore` vs `@ts-expect-error`. Which do you use and why?
**Approach:** `@ts-expect-error` fails the build when the error disappears, so it's self-cleaning. `@ts-ignore` hides errors silently. Use the first, add a ticket reference, and avoid both where possible.

**Real-life example:** We found an old `@ts-ignore` that hid a real null bug after a library update. We replaced it with `@ts-expect-error` and a ticket link, and the build caught the next issue immediately.

### Q3: How do you stop teams from adding `any` everywhere?
**Approach:** Lint rules, code review standards, CI type checks, and clear guidance on alternatives such as `unknown` and generics.

**Real-life example:** We added `no-explicit-any` as a warning, then as an error for new files. A short internal guide showed how to type common cases, so developers had an alternative ready.

### Q4: When would you choose a type over an interface?
**Approach:** Interfaces suit object shapes that can be extended or merged. Types suit unions, intersections, mapped types, and computed types. Be consistent within the codebase.

**Real-life example:** We used `interface` for component props and API models, and `type` for unions such as request states and route params.

### Q5: How do you share types between frontend and backend?
**Approach:** Options include a shared package in a monorepo, generated types from an OpenAPI or GraphQL schema, or a single schema library whose inferred type both sides import. Choose based on team size and how often the contract changes.

**Real-life example:** For a small team, we kept a shared `contracts` package with Zod schemas. Both the frontend and backend parsed and validated against the same schemas, and a breaking change failed CI on both sides.

### Q6: How does TypeScript improve long-term maintainability? Are there costs?
**Approach:** Type safety catches errors early, makes refactoring safer, and documents intent. Costs include build time, learning curve, and complex types that are hard to read. Keep types simple where possible.

**Real-life example:** Renaming a field in a shared type immediately showed 14 places to update, instead of a bug found weeks later. The trade-off was slower builds, which we reduced with incremental compilation.

---

## Part C: Situation-Based (TypeScript-related)

### Q7: You inherit a codebase with many `any` types and no strict mode. What is your plan?
**Approach:** Measure the current state, turn on strictness for new code first, set a target for reducing `any`, and tie the work to feature delivery.

**Real-life example:** I counted about 400 `any` usages. We set new code to strict immediately, added a rule that files touched during a feature must be cleaned up, and reduced the count by about a third in two months without a dedicated rewrite project.

### Q8: A teammate argues that TypeScript slows the team down. How do you respond?
**Approach:** Acknowledge the real costs, then show evidence from bugs caught, refactors made safer, and onboarding time. Propose a trial scope if needed.

**Real-life example:** A teammate felt the types were slowing feature work. We listed the bugs caught in review over one quarter, mostly around API shape changes and null handling. We also agreed to simplify overly complex generic types that were slowing reviews.

### Q9: How do you decide how strict your type rules should be?
**Approach:** Balance correctness and delivery speed. Strict for shared libraries and core business logic. Pragmatic for prototypes and short-lived code. Review the decision as the codebase matures.

**Real-life example:** Our design system and payment module ran in strict mode with no exceptions. The internal admin tools were less strict at first, and we tightened them when they became customer-facing.

### Q10: A runtime error reached production because the types said something different from the actual data. What do you do?
**Approach:** Fix the immediate issue, add validation at the boundary, add a test, and review whether the same pattern exists elsewhere.

**Real-life example:** An API field became nullable without a frontend type change, which caused a crash on one screen. We fixed the screen, added a schema at the API boundary, and searched the codebase for other places that used the same field without checking.

---

## Quick Tips
- Start with the simplest correct type, then add complexity only when needed.
- Explain trade-offs out loud: strictness vs speed, interface vs type, schema vs hand-written guard.
- If you don't know a specific API, say so and explain how you'd find out.
