## Pure functions
- Same input, same output. No side effects.
- Don't read outside state, mutate arguments, or call `Date.now()`, `Math.random()`, `fetch`, or the DOM.
- Pure code is easy to test, cache, and reason about.

## Immutability
- Never mutate. Return new objects and arrays.
- `push` → `[...arr, x]`, `splice` → `filter`, edit → `map`, sort → `[...arr].sort()`.
- Spread is shallow. Copy nested levels too, or use `structuredClone`.
- React compares references (`Object.is`). A new reference is what triggers a re-render.

## Side effects
- Anything beyond returning a value: network, storage, timers, logging, DOM, mutation.
- Keep logic pure, and push side effects to the edges.
- In React, render must be pure. Put side effects in `useEffect` and return a cleanup.

## Composition
- Build bigger behaviour from small functions (`pipe` runs left to right).
- In React, compose components with props and `children`, and compose logic with custom hooks.

## How they connect
Pure functions + immutable updates + side effects at the edges + composed pipelines = code that is easy to test, predictable, and safe for React state.
