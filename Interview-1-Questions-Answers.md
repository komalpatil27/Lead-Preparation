# Interview 1 - Questions Asked & Answers

## Overview
This document contains the actual questions asked during the interview based on feedback, with model answers addressing the interviewer's focus areas.

---

## SECTION 1: Frontend Fundamentals & React

### Q1: Explain your understanding of JavaScript functional programming principles and how immutability relates to React rendering.

**Answer:**

Functional programming is a paradigm that treats computation as the evaluation of mathematical functions, emphasizing pure functions and avoiding mutable state. Key principles include:

**Core Concepts:**
1. **Pure Functions** - Functions with no side effects that always produce the same output for the same input
2. **Immutability** - Data cannot be modified after creation; new values are created instead
3. **First-Class Functions** - Functions can be passed as arguments and returned from functions
4. **Function Composition** - Combining simple functions to create more complex ones

**Relevance to React:**

React's rendering model depends heavily on immutability:
- React uses **shallow comparison** of object references to detect state changes
- When you mutate state directly, React cannot detect the change because the reference remains the same
- Example:
  ```javascript
  // ❌ Won't trigger re-render (same reference)
  const state = [1, 2, 3];
  state.push(4);
  setState(state);
  
  // ✅ Will trigger re-render (new reference)
  setState([...state, 4]);
  ```

**Why It Matters:**
- Prevents subtle bugs where state changes don't render
- Enables React's optimization strategies (memoization, shouldComponentUpdate)
- Makes code more predictable and easier to test
- Essential for time-travel debugging and undo/redo functionality

---

### Q2: Walk us through React's re-render mechanism. What specifically triggers a re-render?

**Answer:**

**React Re-render Triggers:**

1. **State Changes** (Primary trigger)
   - When setState is called with a new value
   - React detects through reference comparison
   ```javascript
   const [count, setCount] = useState(0);
   setCount(count + 1); // Triggers re-render
   ```

2. **Props Changes** (Component re-renders if parent props reference changes)
   - Only if the prop reference itself changes
   - Nested object changes don't trigger if reference is same
   ```javascript
   // ❌ Always creates new reference
   <Child data={{ id: 1 }} />
   
   // ✅ Stable reference
   const data = useMemo(() => ({ id: 1 }), []);
   <Child data={data} />
   ```

3. **Parent Re-renders** (Child always re-renders by default)
   - Every parent re-render causes child re-render
   - Can be prevented with React.memo
   ```javascript
   const MemoChild = React.memo(Child);
   // Now only re-renders if props reference changes
   ```

**React's Shallow Comparison:**

React uses shallow comparison to detect changes:
- Compares object reference (===), not deep equality
- Only checks first level of properties
- Sufficient for most cases because immutability creates new references

**Optimization Techniques:**

1. **React.memo** - Memoize component to prevent re-renders if props unchanged
2. **useMemo** - Memoize expensive calculations
3. **useCallback** - Memoize function references
4. **Key Prop** - Help React identify which elements have changed in lists

**Why Understanding This Matters:**
- Enables performance optimization
- Prevents unnecessary re-renders
- Explains why immutability is crucial
- Helps debug performance issues

---

### Q3: Describe your approach to handling hydration in Server-Side Rendered (SSR) applications. How do you debug hydration mismatches?

**Answer:**

**What is Hydration:**

Hydration is the process where JavaScript "attaches" to server-rendered HTML, making it interactive:
1. Server renders React to HTML string
2. HTML sent to browser and displayed
3. JavaScript bundle loads
4. React re-renders components
5. React compares its render with existing DOM
6. Event listeners attached, app becomes interactive

**Common Causes of Mismatches:**

1. **Random/Non-Deterministic Values**
   ```javascript
   // ❌ Different on server vs client
   <div>{Math.random()}</div>
   
   // ✅ Use useEffect for client-only code
   const [randomId, setRandomId] = useState(null);
   useEffect(() => setRandomId(Math.random()), []);
   ```

2. **Browser APIs in Initial Render**
   ```javascript
   // ❌ window doesn't exist on server
   const isMobile = window.innerWidth < 768;
   
   // ✅ Use useEffect
   useEffect(() => {
     setIsMobile(window.innerWidth < 768);
   }, []);
   ```

3. **Timestamps and Dates**
   ```javascript
   // ❌ Different on every render
   <div>{new Date().toISOString()}</div>
   
   // ✅ Use useEffect
   ```

**Debugging Strategy:**

1. **Check Console** - React logs hydration warnings with specific elements
2. **Identify Pattern** - Look for random, time-based, or browser-specific values
3. **Inspect Elements** - Compare server and client HTML
4. **Use DevTools** - React DevTools shows which elements don't match
5. **Test Both Paths** - Render server-side and client-side separately

**Best Practices:**
- Keep server and client render logic identical
- Use useEffect for browser-specific code
- Use useLayoutEffect for initial state sync
- Test SSR thoroughly in development
- Avoid suppressHydrationWarning unless temporary

**Why This Matters:**
- Poor hydration causes Flash of Unstyled Content (FOUC)
- Impacts user experience and perceived performance
- Can cause subtle bugs where server and client are out of sync
- Essential for Next.js and similar SSR frameworks

---

## SECTION 2: Web Communication & APIs

### Q4: Compare REST and GraphQL. When would you recommend each, and what are the key trade-offs?

**Answer:**

**REST Characteristics:**
- HTTP-based with standard methods (GET, POST, PUT, DELETE)
- Fixed data structure per endpoint
- Simple to understand and implement
- Excellent HTTP caching support

**GraphQL Characteristics:**
- Single endpoint with query language
- Client specifies exact data needed
- Strongly typed schema
- Complex but powerful

**Key Trade-offs:**

| Factor | REST | GraphQL |
|--------|------|---------|
| Simplicity | ✅ Easy to learn | ❌ Steeper curve |
| Over-fetching | ❌ Common | ✅ Eliminated |
| Under-fetching | ❌ Multiple requests | ✅ Single request |
| Caching | ✅ HTTP caching native | ❌ Complex caching |
| File uploads | ✅ Simple | ❌ Requires special handling |
| Real-time | ⚠️ WebSockets addon | ✅ Subscriptions built-in |
| Learning curve | ✅ Low | ❌ Higher |
| Server complexity | ✅ Simple | ❌ More complex |

**When to Choose REST:**

1. **Simple CRUD APIs** - Basic operations, straightforward resources
2. **Public APIs** - Where simplicity matters for adoption
3. **File-heavy operations** - Downloads/uploads easier
4. **Heavily cached data** - Product catalogs, static content
5. **Small teams** - Less overhead in learning and implementation

**When to Choose GraphQL:**

1. **Complex relationships** - Users with posts, comments, recommendations
2. **Multiple client types** - Web, mobile, TV apps with different needs
3. **Mobile applications** - Bandwidth optimization crucial
4. **Real-time requirements** - Need live data updates
5. **Rapid prototyping** - Schema-driven development beneficial
6. **Data domains** - E-commerce, social networks, content platforms

**Real-World Recommendation:**

Many modern applications use **hybrid approach**:
- REST for simple, cacheable resources (product catalog)
- GraphQL for complex queries and real-time (shopping cart, notifications)
- Separate concerns by domain

**Why This Matters:**
- Architectural decision affects entire application
- Performance and scalability implications
- Team expertise and tooling considerations
- Client diversity and use case evolution

---

### Q5: How would you implement caching strategies in a GraphQL application to optimize performance?

**Answer:**

**The Challenge:**

GraphQL has one endpoint with variable queries, making HTTP-level caching problematic (unlike REST where URL = cache key).

**Caching Strategies:**

**1. Persistent Queries (Recommended for Production)**
```javascript
// Instead of sending full query, send hash
// Query file (persisted on server)
query GetUser($id: ID!) {
  user(id: $id) { name email }
}

// Client sends: { id: "abc123", variables: { id: 1 } }
// Enables HTTP caching: POST /graphql?id=abc123
```

Benefits:
- HTTP caching works again
- Smaller request payloads
- Security (whitelist allowed queries)

**2. Client-Side Cache (Apollo Client)**
```javascript
// Automatic in-memory caching with normalization
const client = new ApolloClient({
  cache: new InMemoryCache({
    typePolicies: {
      User: {
        keyFields: ['id']
      }
    }
  })
});

// Use fetchPolicy to control cache behavior
useQuery(GET_USER, {
  variables: { id: 1 },
  fetchPolicy: 'cache-first' // Priority: cache > network
});
```

Fetch Policies:
- **cache-first**: Return cache if available, fetch if missing
- **network-only**: Always fetch fresh
- **cache-and-network**: Return cache immediately, fetch in background
- **no-cache**: Never cache

**3. Server-Side Caching with DataLoader**
```javascript
// Batch and deduplicate database queries
const userLoader = new DataLoader(async (ids) => {
  const users = await db.User.find({ id: { $in: ids } });
  return ids.map(id => users.find(u => u.id === id));
});

// Automatically caches within request
Query: {
  user: (_, { id }) => userLoader.load(id)
}
```

**4. Redis for Persistent Cache**
```javascript
// Cache expensive queries
Query: {
  user: async (_, { id }) => {
    const cached = await redis.get(`user:${id}`);
    if (cached) return JSON.parse(cached);
    
    const user = await db.User.findById(id);
    await redis.setex(`user:${id}`, 3600, JSON.stringify(user));
    return user;
  }
}
```

**5. Invalidation Strategies**

Time-based (TTL):
```javascript
redis.setex('user:1', 3600, data); // 1 hour expiry
```

Event-based:
```javascript
// When data changes, invalidate cache
app.post('/user/:id', async (req, res) => {
  const user = await db.User.updateOne({...});
  await redis.del(`user:${user.id}`); // Invalidate
  pubsub.publish('USER_UPDATED', { user });
});
```

Manual invalidation:
```javascript
client.cache.evict({ id: client.cache.identify(user) });
```

**Best Practices:**
- Combine multiple caching layers
- Use field-level caching policies
- Monitor cache hit rates
- Implement proper invalidation
- Consider cache size and memory limits
- Use cache-and-network for critical data

**Why This Matters:**
- GraphQL performance depends heavily on caching strategy
- Direct impact on bandwidth and latency
- Prevents overwhelming backend with duplicate queries
- Improves user experience, especially on mobile

---

## SECTION 3: Performance & Web Standards

### Q6: Explain Core Web Vitals and walk us through how you would diagnose and fix a performance issue.

**Answer:**

**Core Web Vitals:**

Google's 3 key metrics for web quality and user experience:

**1. LCP (Largest Contentful Paint)**
- **Measure**: Time to render largest visible element
- **Target**: < 2.5 seconds
- **Impact**: First impression of page speed

Elements counted: images, SVGs, video, text blocks

**Causes of Poor LCP:**
- Unoptimized images (large file size)
- Slow server response (TTFB)
- Render-blocking JavaScript or CSS
- Client-side rendering delay

**Fixes:**
```javascript
// 1. Optimize images
<picture>
  <source srcSet="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="" />
</picture>

// 2. Preload critical resources
<link rel="preload" as="image" href="hero.jpg" />

// 3. Lazy load non-critical content
<img loading="lazy" src="image.jpg" />

// 4. Reduce JavaScript blocking
<script async src="app.js"></script>

// 5. SSR for critical content
// Render above-the-fold on server
```

**2. FID/INP (Input Delay / Interaction to Next Paint)**
- **Measure**: Responsiveness to user interaction
- **Target**: FID < 100ms, INP < 200ms
- **Impact**: Perceived responsiveness

**Causes of Poor INP:**
- Long JavaScript execution blocking main thread
- Heavy event handlers
- Large DOM causing layout shifts
- Complex CSS calculations

**Fixes:**
```javascript
// 1. Break long tasks into chunks
async function processData(items) {
  for (const item of items) {
    process(item);
    if (shouldYield()) {
      await new Promise(r => setTimeout(r, 0));
    }
  }
}

// 2. Use Web Workers for heavy computation
const worker = new Worker('heavy-work.js');
worker.postMessage(data);

// 3. Debounce event handlers
const debouncedSearch = debounce(search, 300);

// 4. Defer non-critical work
input.addEventListener('input', (e) => {
  updateUI(); // Critical - instant
  requestIdleCallback(() => validateForm()); // Later
});
```

**3. CLS (Cumulative Layout Shift)**
- **Measure**: Visual stability - unexpected layout shifts
- **Target**: < 0.1
- **Impact**: User frustration, misclicks

**Causes:**
- Images without width/height
- Ads or notifications loading
- Font loading causing text shift

**Fixes:**
```javascript
// 1. Set explicit dimensions
<img src="hero.jpg" width="800" height="600" />

// 2. Use aspect-ratio CSS
img {
  aspect-ratio: 800 / 600;
  width: 100%;
}

// 3. Reserve space for ads
<div style="height: 50px;">
  {adLoaded && <Ad />}
</div>

// 4. Font loading strategy
@font-face {
  font-display: swap; // Show fallback immediately
}
```

**Diagnostic Workflow:**

1. **Measure**: Use Lighthouse, PageSpeed Insights
2. **Identify**: Which metric is problematic?
3. **Deep dive**: Chrome DevTools
   - Performance tab: See timeline
   - Network tab: Identify slow resources
   - Coverage tab: Unused CSS/JS
4. **Implement**: Code split, optimize assets, remove unused code
5. **Verify**: Measure again, compare before/after

**React-Specific Optimization:**

```javascript
// 1. Code splitting
const Dashboard = React.lazy(() => import('./Dashboard'));

// 2. Memoization
const MemoChild = React.memo(Child);

// 3. useTransition for non-blocking updates
const [isPending, startTransition] = useTransition();
startTransition(() => setResults(search(term)));

// 4. Profiling
<Profiler id="App" onRender={onRenderCallback}>
  <App />
</Profiler>
```

**Why This Matters:**
- Direct impact on SEO ranking
- Correlates with business metrics (conversions, bounce rate)
- User retention significantly affected
- Mobile users especially sensitive to performance

---

### Q7: What are WCAG accessibility standards and how would you implement accessible features in your applications?

**Answer:**

**WCAG Overview:**

Web Content Accessibility Guidelines (WCAG) has 3 levels:
- **Level A**: Basic
- **Level AA**: Recommended (most important)
- **Level AAA**: Enhanced

**Four Core Principles (POUR):**

1. **Perceivable** - Information must be perceivable
2. **Operable** - Must be usable via keyboard/mouse
3. **Understandable** - Content and interface must be clear
4. **Robust** - Must work with assistive technologies

**Key Implementation Areas:**

**1. Semantic HTML**
```javascript
// ❌ Bad
<div onClick={handleClick}>Click me</div>

// ✅ Good - semantic, accessible
<button onClick={handleClick}>Click me</button>
// Screen reader: "Button, click me"
// Keyboard: Tab to it, press Enter/Space
```

**2. Text Alternatives**
```javascript
// ❌ Bad - no alt text
<img src="logo.png" />

// ✅ Good - descriptive alt text
<img src="logo.png" alt="Company logo" />

// For SVGs
<svg aria-label="Loading indicator">
  <circle />
</svg>
```

**3. Color Contrast**
```javascript
// Minimum ratios:
// Normal text: 4.5:1 (AA), 7:1 (AAA)
// Large text: 3:1 (AA), 4.5:1 (AAA)

// ✅ Good contrast
<span style={{ color: '#555', background: '#fff' }}>
  Readable text
</span>

// Tools: WebAIM Contrast Checker, Chrome DevTools
```

**4. Keyboard Navigation**
```javascript
// All functionality must be keyboard accessible
// Tab through page
// Focus indicators visible
// No keyboard traps

// Focus management
function Modal({ isOpen, onClose }) {
  const closeRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);
  
  return (
    <div role="dialog" aria-modal="true">
      <button ref={closeRef} onClick={onClose}>Close</button>
    </div>
  );
}
```

**5. ARIA Attributes**
```javascript
// Use when HTML can't express semantics

// Expanding/collapsing
<button
  aria-expanded={expanded}
  aria-controls="menu"
  onClick={toggle}
>
  Menu
</button>

// Form validation
<input
  aria-required="true"
  aria-invalid={!!error}
  aria-describedby={error ? 'error-msg' : undefined}
/>
{error && <span id="error-msg">{error}</span>}

// Live regions for dynamic content
<div aria-live="polite" aria-atomic="true">
  {message}
</div>
```

**6. Form Accessibility**
```javascript
function AccessibleForm() {
  return (
    <form aria-label="User registration">
      <label htmlFor="email">
        Email <span aria-label="required">*</span>
      </label>
      <input
        id="email"
        type="email"
        aria-required="true"
        aria-describedby={error ? 'error' : undefined}
      />
      {error && <span id="error" role="alert">{error}</span>}
    </form>
  );
}
```

**Testing for Accessibility:**

1. **Automated Testing**
   ```javascript
   import { axe } from 'jest-axe';
   
   test('no violations', async () => {
     const { container } = render(<Component />);
     expect(await axe(container)).toHaveNoViolations();
   });
   ```

2. **Manual Testing**
   - Keyboard navigation (Tab through page)
   - Screen reader (NVDA, JAWS, VoiceOver)
   - Color contrast checker
   - Focus indicators visible

3. **Tools**
   - axe DevTools (Chrome extension)
   - WAVE (WebAIM)
   - Lighthouse audit
   - Real screen readers

**Why This Matters:**
- 15% of world population has disability
- Legal requirement (WCAG compliance)
- Better UX for everyone (curb cuts principle)
- SEO benefits
- Demonstrates inclusive thinking

---

## SECTION 4: Architecture & Design

### Q8: Describe your experience with micro-frontend architecture. How would you explain the host/remote model?

**Answer:**

**Micro-Frontend Architecture Overview:**

Breaking a frontend application into smaller, independently deliverable applications that work together.

**Host/Remote Model (Module Federation):**

```
Host Application
├── Can consume components from Remote apps
├── Orchestrates routing and layout
└── Provides shared dependencies

Remote Applications
├── Expose components/modules
├── Can be deployed independently
├── Lazy loaded into Host
└── Maintain own dependencies
```

**Key Concepts:**

**1. Expose vs Consume**

```javascript
// Remote Application (module-federation.config.js)
new ModuleFederationPlugin({
  name: 'userModule',
  filename: 'remoteEntry.js',
  exposes: {
    './UserProfile': './src/components/UserProfile'
  },
  shared: ['react', 'react-dom'] // Shared dependencies
})

// Host Application
new ModuleFederationPlugin({
  name: 'mainApp',
  remotes: {
    userModule: 'userModule@http://localhost:3001/remoteEntry.js'
  },
  shared: ['react', 'react-dom']
})

// In Host component
const UserProfile = lazy(() => import('userModule/UserProfile'));
```

**2. Organizational Benefits**

- **Independent Teams**: Each team owns a micro-frontend
- **Independent Deployment**: Deploy without coordinating
- **Technology Freedom**: Use different frameworks/versions (with care)
- **Reduced Bundle Size**: Load only needed modules
- **Parallel Development**: Teams work independently

**3. Data Sharing & Communication**

```javascript
// Shared state/events between remotes
const EventBus = {
  listeners: {},
  on: (event, callback) => {
    // Subscribe to events
  },
  emit: (event, data) => {
    // Publish events
  }
};

// Or use shared context if using same React version
const AppContext = createContext();
```

**4. Dependency Management**

```javascript
// Share common dependencies (webpack)
shared: {
  react: {
    singleton: true,
    requiredVersion: '^18.0.0'
  },
  'react-dom': {
    singleton: true,
    requiredVersion: '^18.0.0'
  }
}

// Prevents multiple versions of React loaded
```

**Best Practices:**

1. **Clear Boundaries**: Well-defined contracts between host and remotes
2. **Version Management**: Handle breaking changes carefully
3. **Error Handling**: Fallbacks if remote fails to load
4. **Shared Utilities**: Common authentication, logging, HTTP client
5. **Testing**: Test host and remotes independently

**Trade-offs:**

Pros:
- Independent scaling and deployment
- Team autonomy
- Reduced complexity per team

Cons:
- Increased operational complexity
- Network overhead (multiple bundles)
- Debugging across applications
- Dependency duplication if not careful

**Why This Matters:**
- Enables large organizations to scale development
- Allows different teams to work independently
- Reduces merge conflicts and coordination
- Improves deployment velocity

---

### Q9: Explain your understanding of different CSS methodologies and how you identify maintainability issues.

**Answer:**

**CSS Methodology Approaches:**

**1. BEM (Block Element Modifier)**
```css
/* Block: Standalone component */
.card {}

/* Element: Part of block */
.card__header {}
.card__body {}

/* Modifier: Variation */
.card--featured {}
.card__header--dark {}

/* Usage */
.card.card--featured .card__header--dark { }
```

Benefits:
- Clear naming hierarchy
- Scoped styles reduce conflicts
- Easy to understand relationships

**2. Utility-First (Tailwind)**
```javascript
// Instead of writing CSS
<div className="p-4 bg-white rounded-lg shadow-md">
  <h1 className="text-2xl font-bold text-gray-900">
    Title
  </h1>
</div>

// Pros: Speed, consistency, less CSS written
// Cons: HTML bloat, less abstraction
```

**3. CSS-in-JS (Styled Components)**
```javascript
const StyledButton = styled.button`
  padding: 8px 16px;
  background: ${props => props.primary ? 'blue' : 'gray'};
  border-radius: 4px;
  
  &:hover {
    opacity: 0.8;
  }
`;

// Pros: Scoped styles, dynamic theming, JS capabilities
// Cons: Runtime overhead, learning curve
```

**Identifying Maintainability Issues:**

**1. Specificity Wars**
```css
/* ❌ Escalating specificity */
.btn { color: blue; }
.container .btn { color: red; } /* Specificity: 0,2,1 */
#main .container .btn { color: green; } /* Specificity: 0,3,1 */
button.primary.btn { color: yellow; } /* Keeps escalating */

// ✅ Consistent, flat specificity
.btn { color: blue; }
.btn--primary { color: red; } /* Same specificity */
.btn--success { color: green; } /* Same specificity */
```

**2. Dead Code**
```javascript
// Identify unused CSS
// Tools: Chrome DevTools Coverage tab
// Show which CSS is never used
```

**3. Magic Numbers**
```css
/* ❌ Unmaintainable */
.card {
  margin-top: 13px; /* Why 13? Who knows! */
  padding: 11px;
}

/* ✅ Meaningful */
:root {
  --spacing-unit: 4px;
  --spacing-small: calc(var(--spacing-unit) * 3);
  --spacing-medium: calc(var(--spacing-unit) * 4);
}

.card {
  margin-top: var(--spacing-medium);
  padding: var(--spacing-small);
}
```

**4. Lack of Component Structure**
```css
/* ❌ Global styles, hard to refactor */
.header { ... }
.header-logo { ... }
.header-nav { ... }
.header-item { ... }

/* ✅ Component-scoped */
.header { ... }
.logo { ... }
.nav { ... }
.nav-item { ... }

/* Even better: CSS Modules or CSS-in-JS */
```

**5. Inconsistent Naming**
```css
/* ❌ Inconsistent */
.btn { }
.button-primary { }
.submit_button { }
.action-btn { }

/* ✅ Consistent naming scheme */
.btn { }
.btn--primary { }
.btn--submit { }
.btn--action { }
```

**Maintenance Signals:**

Red flags:
- Cascading specificity
- Large CSS file (>10KB uncompressed)
- Unused selectors
- Magic numbers without explanation
- Inconsistent naming schemes
- Tight coupling (HTML structure in selectors)
- !important usage

Green signals:
- Consistent methodology
- Clear naming conventions
- Scoped/modular approach
- CSS variables for theming
- Regular refactoring
- Component-based architecture
- Good documentation

**Best Practices:**

1. **Choose methodology early**: BEM, utility-first, or CSS-in-JS
2. **Be consistent**: All team members follow same approach
3. **Scope styles**: Use modules, BEM, or CSS-in-JS to avoid conflicts
4. **Use variables**: CSS variables for theming and spacing
5. **Remove dead code**: Regular audits
6. **Document**: Explain non-obvious decisions
7. **Test**: Visual regression testing

**Why This Matters:**
- CSS maintainability directly affects development speed
- Poor CSS architecture leads to bugs and frustration
- Scaling CSS is one of the hardest problems in web development
- Good methodology prevents regressions and enables teamwork

---

## SECTION 5: Testing & Quality

### Q10: Describe your testing stack and approach. How do you differentiate between unit, integration, and end-to-end testing?

**Answer:**

**Testing Pyramid:**

```
         E2E Tests (10%)
        /           \
       /  Integration \
      /    Tests (30%)  \
     /___________________\
    Unit Tests (60%)
```

**1. Unit Tests (Foundation - 60%)**

Test individual functions/components in isolation.

```javascript
// Testing a pure function
test('adds two numbers', () => {
  expect(add(2, 3)).toBe(5);
});

// Testing a React component
test('Button renders with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});

// Using: Jest, Vitest
```

Characteristics:
- Fast (milliseconds)
- No dependencies/mocks
- High code coverage
- Test single responsibility

**2. Integration Tests (30%)**

Test how components/modules work together.

```javascript
// Testing component interaction
test('Counter increments when button clicked', () => {
  render(<Counter />);
  const button = screen.getByRole('button', { name: /increment/i });
  
  fireEvent.click(button);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});

// Testing with mock API
test('Form submission calls API', async () => {
  const mockFetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => ({ id: 1 }) })
  );
  
  render(<Form onSubmit={mockFetch} />);
  fireEvent.click(screen.getByText('Submit'));
  
  await waitFor(() => {
    expect(mockFetch).toHaveBeenCalled();
  });
});

// Using: React Testing Library, Jest
```

Characteristics:
- Medium speed (seconds)
- Tests behavior, not implementation
- Uses React Testing Library philosophy
- Focuses on user interaction

**3. End-to-End Tests (10%)**

Test complete user workflows in real browser.

```javascript
// Using Playwright
test('User can login and view dashboard', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button:text("Login")');
  
  await page.waitForURL('**/dashboard');
  expect(await page.isVisible('text=Welcome back')).toBeTruthy();
});

// Using: Playwright, Cypress, Selenium
```

Characteristics:
- Slowest (seconds to minutes)
- Test real application flow
- Test in actual browser
- Most like real user behavior

**Testing Tools:**

**Jest** (Test Runner)
- Unit testing framework
- Built-in mocking
- Snapshot testing
- Coverage reporting

**React Testing Library** (Testing Utilities)
- Query by role/label (accessible queries)
- Focus on behavior, not implementation
- Discourage testing internals
- Best practices built-in

```javascript
// ❌ Testing implementation
const { container } = render(<Button>Click</Button>);
expect(container.querySelector('.btn')).toBeInTheDocument();

// ✅ Testing behavior (accessible)
render(<Button>Click</Button>);
expect(screen.getByRole('button', { name: /click/i })).toBeInTheDocument();
```

**Playwright** (E2E Testing)
- Multi-browser support (Chrome, Firefox, Safari)
- Fast execution
- Good debugging tools
- Reliable locators

**Coverage Strategy:**

```javascript
// Coverage categories:
- Line Coverage: % of lines executed
- Branch Coverage: % of if/else branches tested
- Function Coverage: % of functions tested
- Statement Coverage: % of statements executed

// Target: 70-80% overall
// Critical paths: 100%
// Nice-to-have features: 50%
```

**Best Practices:**

1. **Test Behavior, Not Implementation**
   ```javascript
   // ❌ Bad - tests implementation
   expect(component.state.count).toBe(1);
   
   // ✅ Good - tests behavior
   expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
   ```

2. **Use Accessible Queries**
   ```javascript
   // ✅ Prefer
   screen.getByRole('button', { name: /submit/i })
   screen.getByLabelText('Email')
   screen.getByPlaceholderText('Enter name')
   
   // ❌ Avoid
   screen.getByTestId('submit-btn') // Testing detail
   screen.getByClassName('btn-submit')
   ```

3. **Test User Interactions**
   ```javascript
   // ✅ Test what users do
   fireEvent.click(button);
   userEvent.type(input, 'text');
   
   // ❌ Avoid testing implementation
   component.setState({ isOpen: true });
   ```

4. **Write Tests for Edge Cases**
   ```javascript
   // Test error states, empty states, loading states
   test('shows error message when API fails', async () => {
     mockFetch.mockRejectedValue(new Error('API error'));
     render(<DataDisplay />);
     
     await waitFor(() => {
       expect(screen.getByText(/error occurred/i)).toBeInTheDocument();
     });
   });
   ```

**Testing Checklist:**

- [ ] Unit tests for utility functions (100%)
- [ ] Integration tests for components (70%)
- [ ] E2E tests for critical flows (key paths)
- [ ] Edge cases covered
- [ ] Error states tested
- [ ] Loading states tested
- [ ] Accessibility tested
- [ ] Performance acceptable

**Why This Matters:**
- Tests provide confidence in code changes
- Faster development (fewer manual tests)
- Better code design (testable = maintainable)
- Catches regressions early
- Documentation through tests

---

## SECTION 6: Leadership & Delivery

### Q11: How do you approach requirement analysis and breaking down high-level requirements into technical tasks?

**Answer:**

**Requirement Analysis Process:**

**Step 1: Understand the Goal**
```
Why is this feature needed?
Who is it for?
What problem does it solve?
What's the success metric?
```

Example:
- Feature: User profiles
- Why: Users want to customize their experience
- For: End users
- Problem: No way to personalize app
- Success: 70% users fill profile

**Step 2: Clarify Requirements**

Ask questions to fill gaps:
```
- What data should the profile contain?
- Who can edit: only themselves?
- Are there privacy settings?
- What happens to profile on deletion?
- Mobile/desktop both?
- Performance requirements?
- Internationalization needed?
```

**Step 3: Break Down into Technical Tasks**

```
High-level: "Build user profile feature"

Technical breakdown:
├── Database
│   ├── Add user_profile table
│   ├── Add profile_pictures table
│   └── Add privacy_settings table
├── Backend APIs
│   ├── GET /api/users/:id/profile
│   ├── POST /api/users/:id/profile
│   ├── PUT /api/users/:id/profile
│   └── DELETE /api/users/:id/profile
├── Frontend
│   ├── Profile view component
│   ├── Profile edit form
│   ├── Profile picture upload
│   └── Privacy settings UI
└── Testing
    ├── Unit tests for profile logic
    ├── Integration tests for API
    └── E2E test for complete flow
```

**Step 4: Identify Requirements**

```
Functional:
- User can view own profile
- User can edit profile
- User can upload profile picture
- User can set privacy settings

Non-Functional:
- Profile loads in < 1 second
- Images < 5MB
- Support 100K concurrent users
- Available 99.9% uptime

Constraints:
- Timeline: 2 weeks
- Budget: $X
- Team size: 3 developers
- Tech stack: React, Node.js, PostgreSQL
```

**Step 5: Estimate & Plan**

```
Task estimation:
- Database schema: 4 hours
- Backend APIs: 16 hours (4 per API)
- Frontend UI: 24 hours (8 per component)
- Testing: 12 hours
- Integration: 4 hours
- Contingency (20%): 12 hours
Total: ~72 hours (1.8 weeks for 1 developer)

Sprint planning:
Week 1: Backend APIs + DB
Week 2: Frontend + Testing
Week 3: Integration + Buffer
```

**Step 6: Handle Ambiguity**

When requirements are unclear:
```
Option 1: Request clarification
- Ask stakeholders specific questions
- Get approval on interpretation

Option 2: Use spike approach
- Timebox exploration (4-8 hours)
- Build prototype or proof of concept
- Determine feasibility
- Then plan proper implementation

Option 3: Build MVP first
- Implement minimum viable version
- Get feedback
- Iterate based on learnings
```

**Example Breakdown:**

Requirement: "Users can search for products"

Questions to ask:
- Search what: name, description, tags?
- Search scope: only available products?
- How many results: 10, 50, all?
- Filters: price, category, rating?
- Sorting: relevance, price, date?
- Mobile/desktop same functionality?
- Performance: results in < 500ms?

Tasks:
1. Database indexing (2 hours)
2. Search API endpoint (8 hours)
   - Implement search logic
   - Add filtering
   - Add sorting
   - Add pagination
3. Frontend search component (12 hours)
   - Search input
   - Results display
   - Filtering UI
   - Sorting options
   - Pagination UI
4. Testing (6 hours)

**Best Practices:**

1. **Create User Stories**
   ```
   As a [user type]
   I want [functionality]
   So that [benefit/outcome]
   
   Acceptance Criteria:
   - [ ] User can do X
   - [ ] System validates Y
   - [ ] Error message shows Z
   ```

2. **Define Acceptance Criteria**
   - Clear, testable conditions
   - From user perspective
   - Covers happy path and errors

3. **Identify Dependencies**
   - External APIs
   - Database schema changes
   - Third-party services
   - Team dependencies

4. **Estimate Conservatively**
   - Include testing
   - Include integration
   - Include buffer (20%)
   - Don't estimate unknowns (spike first)

5. **Document Decisions**
   - Why this approach?
   - Alternatives considered?
   - Trade-offs made?
   - Risks identified?

**Why This Matters:**
- Good breakdown prevents surprises
- Enables accurate estimates
- Clarifies expectations with stakeholders
- Reduces scope creep
- Improves team coordination

---

### Q12: Describe your approach to mentoring and developing team members.

**Answer:**

**Mentoring Philosophy:**

Guide people to find solutions rather than just giving answers. Help them grow while delivering results.

**Key Mentoring Principles:**

1. **Understand Their Goals**
   ```
   Regular conversations:
   - Where do you want to grow?
   - What skills do you want to develop?
   - What are your 6-month, 1-year goals?
   - What are your challenges?
   - How can I help?
   ```

2. **Provide Growth Opportunities**
   ```
   Task Assignment Strategy:
   - 70% tasks in comfort zone (build confidence)
   - 20% stretch tasks (develop new skills)
   - 10% challenging tasks (push boundaries)
   
   For junior developer:
   - 70%: Fix bugs, small features
   - 20%: Implement API endpoint with guidance
   - 10%: Lead architecture decision with support
   ```

3. **Use Coaching Questions**
   ```
   Instead of: "Here's how to do X"
   Ask:
   - What have you tried so far?
   - What do you think might work?
   - Have you encountered this before?
   - What resources could help?
   - How would you approach this?
   
   Then guide, not direct
   ```

4. **Code Review as Teaching**
   ```
   ❌ Bad feedback:
   "This is wrong. Do it this way instead."
   
   ✅ Good feedback:
   "I see you used map here. What do you think about 
   using reduce instead? Here's why it might be better..."
   
   - Explain reasoning
   - Ask for their input
   - Celebrate good choices
   - Learn together
   ```

5. **Regular Feedback Cycles**
   ```
   Structured approach:
   - Weekly 1:1s (30 min)
   - Bi-weekly deep dives (60 min)
   - Monthly progress review
   - Quarterly goal setting
   
   In 1:1s cover:
   - Wins and successes
   - Challenges and blockers
   - Learning and growth
   - Development plan progress
   ```

**Example Mentoring Scenarios:**

**Scenario 1: Junior Developer Struggling**
```
Observation: Code quality declining, frustration visible

Approach:
1. Understand: Ask what's going on
2. Listen: Hear their perspective
3. Validate: "That's a common challenge"
4. Offer options: "Want to pair on this? Should we look 
   at the architecture together?"
5. Support: "Let's break it down into smaller pieces"
6. Check in: "How are you feeling about it now?"

Follow-up:
- Provide resources to help
- Build their confidence
- Celebrate when they solve it
```

**Scenario 2: High Performer Wanting Leadership**
```
Opportunity: They're ready for more responsibility

Approach:
1. Discuss goals: "What kind of leadership interests you?"
2. Assess readiness: "What leadership skills would you like 
   to develop?"
3. Create plan:
   - Lead technical discussions
   - Mentor junior developer
   - Own architecture for feature
   - Present to stakeholders
4. Support: Regular check-ins, feedback
5. Evaluate: Is this path right for them?
```

**Scenario 3: Conflict in Team**
```
Problem: Two team members not working well together

Approach:
1. Individual conversations: Understand each perspective
2. Listen without judgment
3. Identify interests (not positions)
4. Facilitate resolution: Bring them together
5. Establish expectations: Clear working agreements
6. Follow up: Is it better?
```

**Development Plan Template:**

```
Name: [Person]
Current Role: [Junior/Mid/Senior Developer]
Strengths: [2-3 things they're good at]
Development Areas: [2-3 things to improve]

Goals (6 months):
1. Goal: [specific, measurable]
   How: [steps to achieve]
   Success: [how we'll measure]
   
2. Goal:
   ...

Milestones:
- Month 1: [checkpoint]
- Month 2-3: [checkpoint]
- Month 4-6: [checkpoint]

Resources:
- Courses: [specific courses]
- Books: [specific books]
- Mentoring: [frequency and focus]
- Stretch projects: [specific projects]

Progress Review: [monthly/quarterly]
```

**Recognizing Different Learners:**

```
Visual Learners:
- Show code examples
- Draw diagrams
- Use visualizations

Kinesthetic Learners:
- Hands-on coding
- Pair programming
- Building things

Auditory Learners:
- Discussions
- Presentations
- Explaining concepts

Reflective Learners:
- Write retrospectives
- Journal learning
- Document decisions
```

**Creating Psychological Safety:**

```
They must feel:
- Safe to ask questions without judgment
- Comfortable admitting mistakes
- Free to try new approaches
- Not blamed for learning failures
- Valued despite struggles

Actions:
- Share your own failures and lessons
- Ask for their input respectfully
- Accept their ideas
- Be humble about what you don't know
- Create blameless post-mortems
```

**Measuring Mentoring Success:**

```
Indicators:
- Person's skills improving
- Confidence increasing
- Goals being achieved
- Taking on harder challenges
- Helping others
- Staying with company
- Career progression

Track:
- Skill development over time
- Project complexity progression
- Feedback improvements
- Leadership readiness
- Team happiness
```

**Why This Matters:**
- Develops future leaders
- Increases retention
- Improves team capability
- Creates culture of learning
- Leads to better mentors
- Direct impact on team performance and company growth

---

## Summary

This Q&A covers the key technical and soft skill areas tested in your interview:

**Technical Areas:**
- JavaScript & React fundamentals (closures, immutability, rendering)
- Web standards (Core Web Vitals, accessibility, protocols)
- Architecture (micro-frontends, caching, testing)

**Professional Skills:**
- Requirement analysis and planning
- Mentoring and team development
- Code quality and testing
- Performance optimization

**Next Steps:**
1. Review these answers thoroughly
2. Practice explaining each concept verbally
3. Prepare real examples from your experience
4. Mock interview with a peer
5. Focus on areas where you felt weak
