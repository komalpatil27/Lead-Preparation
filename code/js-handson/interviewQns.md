# Probable Lead Software Engineer Interview Questions

## 1. JavaScript and Functional Programming
- What is a pure function? Why does it matter?
- Difference between `const` and immutability?
- What is a closure? Give a practical use case.
- `==` vs `===`? What are truthy and falsy values?
- How does the event loop work? Microtasks vs macrotasks?
- `var`, `let`, `const`: scope and hoisting differences?
- How would you deep clone an object? What are the trade-offs?
- What is debouncing vs throttling? When would you use each?
- Explain `this` in arrow functions vs regular functions.

## 2. React
- How does React decide when to re-render?
- Why is referential equality important for `useMemo`, `useCallback`, and `React.memo`?
- When would you use `useReducer` instead of `useState`?
- How do you avoid unnecessary re-renders in a large component tree?
- Controlled vs uncontrolled components: when do you choose each?
- What are the pitfalls of `useEffect` (dependencies, cleanup, stale closures)?
- How would you structure global state? Context, Redux, Zustand, or server state?
- What is the difference between client state and server state? How do you handle caching and refetching?
- Explain keys in lists and why using array index as a key can be a problem.
- How do you handle error boundaries and loading states?

## 3. Architecture and System Design
- How would you design a scalable frontend for a large app with many teams?
- Micro-frontends: when are they worth the complexity?
- How do you design a reusable component library?
- How would you design an autocomplete / typeahead component?
- How would you design a real-time feed or chat UI?
- How do you approach performance: bundle size, code splitting, lazy loading, rendering?
- How do you design an API contract between frontend and backend? REST vs GraphQL trade-offs?
- How would you handle authentication and authorization in a SPA?

## 4. Code Quality, Testing and Tooling
- What is your testing strategy? Unit, integration, and end-to-end?
- How do you test React components? What do you mock and what do you not?
- How do you make code review effective for your team?
- What does a good PR look like to you?
- How do you handle technical debt versus delivering features?
- How do you set up linting, formatting, and CI/CD for a team?

## 5. Leadership and Team Management
- How do you mentor junior and mid-level engineers?
- Tell me about a time you disagreed with a technical decision. What did you do?
- How do you handle an underperforming team member?
- How do you split work and estimate for a team?
- How do you balance speed of delivery with code quality?
- How do you communicate technical risks to non-technical stakeholders?
- How do you grow your team's skills (knowledge sharing, tech talks, pairing)?

## 6. Behavioural (use STAR: Situation, Task, Action, Result)
- Describe a project you led from start to finish.
- Describe a major production bug you handled. What did you learn?
- Tell me about a time you pushed back on a product requirement.
- Describe a time you had to make a decision with incomplete information.
- Why do you want to be a lead? What is your leadership style?
- Where do you see your team in one year?

## 7. Hands-on Coding (likely live)
- Implement a debounce or throttle function.
- Implement a `pipe` or `compose` function.
- Build a counter, todo list, or simple form with validation.
- Flatten a nested array without using `flat()`.
- Implement a memoize function.
- Write an immutable update for a nested object.
- Fetch data with loading, error, and retry states.

## 8. Tips for Answering
- Start with the simplest working answer, then discuss trade-offs.
- Say what you would measure before optimising.
- For leadership questions, give concrete examples with numbers where possible.
- It is fine to say "I don't know, but here is how I would find out."
