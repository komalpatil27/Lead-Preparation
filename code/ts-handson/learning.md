# TypeScript: Quick Recap

## 1. unknown vs any
- `any` turns type checking off for that value. Errors appear only at runtime.
- `unknown` is the safe top type. You must narrow it before using it.
- Use `unknown` for data from outside: API responses, `JSON.parse`, storage, user input.
- Narrow with `typeof`, `in`, `=== null`, `instanceof`, or a type predicate (`value is T`).
- Real life: `unknown` is a sealed parcel. You check it before using what's inside. `any` is using it without looking.

## 2. Generics
- Generics keep type information while working with many types: `first<T>(items: T[]): T | undefined`.
- Constraints with `extends`: `K extends keyof T` means K must be a real key of T.
- Real life: a reusable form template. The fields change, but the structure stays safe.

## 3. Utility Types
- `Partial<T>` (all optional), `Required<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`, `ReturnType<F>`.
- Use `Partial<Omit<Product, "id">>` for an update payload that can't change the id.
- Real life: a job application form where some fields are optional for edits but required on creation.

## 4. Discriminated Unions
- Model states explicitly: `idle | loading | success | error`.
- Each variant has its own fields, so `data` only exists in the `success` state.
- Real life: a parcel tracker. "Delivered" shows a delivery time, but "in transit" doesn't.

## 5. Runtime Validation
- Types are erased at build time. They don't check data arriving at runtime.
- Validate at the boundary (API, forms, storage, env variables), then trust typed data inside.
- Options: a hand-written type guard, or a schema library such as Zod.
- Derive the type from the schema (`z.infer<typeof Schema>`) so the two can't drift apart.
- Real life: airport security. Everyone is checked at the entrance, so people inside can be trusted.

## 6. Gradual Typing and Strictness
- Migrate legacy JavaScript one module at a time. Enable `allowJs` so JS and TS coexist.
- Type module boundaries first: exported functions and shared interfaces.
- Aim for `"strict": true`. Add `.d.ts` files for untyped libraries.
- Prefer `@ts-expect-error` over `@ts-ignore`. The first fails when the error is fixed, so it can't rot silently.
- Track remaining `any` with `@typescript-eslint/no-explicit-any` and reduce it over time.
- Real life: renovating an old house room by room while people still live in it.

## 7. Trade-offs to Remember
- Too loose: bugs get through and types become decoration.
- Too strict too early: the team gets blocked and reaches for `any`.
- Good balance: strict for new code, gradual for legacy code, and a written plan to close the gap.

## How the topics connect
Validate and type external data at the boundary → use generics and utility types for reusable, safe code → model states with discriminated unions → migrate and tighten strictness gradually.
