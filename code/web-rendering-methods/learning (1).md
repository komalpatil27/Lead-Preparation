# Rendering: SSR, CSR, SSG, ISR, Hydration and Re-renders

## 2. Rendering Strategies: The Big Picture

Rendering strategy answers one question: **where and when is the HTML for a page produced?**

| Strategy | HTML produced | When | Typical use |
|---|---|---|---|
| CSR (Client-Side Rendering) | In the browser, by JavaScript | At runtime, on the user's device | Logged-in dashboards, internal tools, highly interactive apps |
| SSG (Static Site Generation) | At build time, on the server or CI | Once, when you build | Marketing pages, docs, blogs, product pages that rarely change |
| SSR (Server-Side Rendering) | On the server, per request | Every request | Personalised pages that must be fresh, e.g. a logged-in account page |
 
---

## 3. CSR (Client-Side Rendering)

**What happens:** The server sends a mostly empty HTML shell and a JavaScript bundle. The browser downloads the JavaScript, runs it, and builds the UI.

**Strengths:** Simple hosting (static files), rich interactivity, fast navigation after the first load.

**Weaknesses:** Slower first meaningful paint on slow devices or networks. Search engines and link previews see less content unless they run JavaScript. The user may see a blank or spinner screen first.

**Real-world scenario:** An internal analytics tool used by staff on office networks. SEO does not matter, the users are logged in, and the app is highly interactive. CSR is a good fit.

**Where it is not a good fit:** A public news article that needs to be indexed by search engines and shared on social media.

---

## 4. SSG (Static Site Generation)

**What happens:** HTML is generated at build time for each page. The server or CDN just serves files. Nothing is computed per request.

**Strengths:** Very fast, cheap to host, cacheable on a CDN, good for SEO.

**Weaknesses:** Content is only as fresh as the last build. Changing content requires a rebuild or revalidation. Not suitable for per-user personalised pages.

**When to use SSG:**
- The content is the same for every visitor.
- It changes rarely, or you can accept a rebuild to update it.
- SEO and speed matter.

**Real-world scenarios:**
- A company's documentation site.
- A blog or marketing landing page.
- A product page for a catalogue of a few hundred items that changes weekly.

**Next.js reference:** In the App Router, a route that does not use request-specific data (cookies, headers, search params read at request time) is statically rendered at build time by default. For dynamic routes with a known list of pages, `generateStaticParams` tells Next.js which pages to build ahead of time.

---

## 5. SSR (Server-Side Rendering)

**What happens:** The server builds the HTML for each request, using request-specific data such as the user's session or cookies. The browser gets complete HTML right away, then loads JavaScript to make it interactive.

**Strengths:** Fresh, personalised content with good first paint and SEO.

**Weaknesses:** Higher server load and latency, since each request does work. Harder to cache at the CDN for personalised pages.

**When to use SSR:**
- The page depends on the request: the logged-in user, a location, A/B test bucket, or real-time data.
- The content must be fresh on every visit and SEO matters.

**Real-world scenarios:**
- An order status page that shows the logged-in user's current order.
- A search results page where the query comes from the URL and results must be current.

**Next.js reference:** In the App Router, a route that reads request-time data (for example, through cookies or headers, or by opting out of caching) is rendered dynamically on each request. In the Pages Router, `getServerSideProps` is the classic way to do SSR per request.

---

## 6. ISR (Incremental Static Regeneration)

**What happens:** A page is statically generated, then regenerated after a set time or when triggered. Visitors usually get the cached static page, and the server updates it in the background.

**Real-world scenario:** An e-commerce product listing with 50,000 items. Prices change a few times a day. Building all pages on every change is too slow, so pages are statically generated and revalidated every few minutes.

**Trade-off:** Users may briefly see slightly stale data. This is acceptable for prices in a catalogue, but not for a bank balance.

**Next.js reference:** Set a revalidation period on a route, or use on-demand revalidation when the data changes in your CMS.

---

## 7. Hydration

**What it is:** Hydration is the process where React takes server-rendered (or statically generated) HTML and attaches event handlers and state to it, so the page becomes interactive without re-creating the DOM from scratch.

**What it is not:** It is not the same as rendering. The HTML already exists. Hydration makes it interactive.

**Why it matters:** Until hydration finishes, the user can see the page but clicks may not work. This gap is sometimes called the "uncanny valley" of SSR.

**Hydration mismatch:** React expects the HTML rendered on the server to match what the client would render on first run. If they differ (for example, a component shows the current time or reads `window` during the first render), React reports a hydration mismatch and may re-render the subtree on the client. Common causes are date and time values, random IDs, browser-only APIs, and user-specific data that differs between server and client.

**Real-world scenario:** A product page is SSG, but the "Add to cart" button needs JavaScript. The HTML is visible immediately. Hydration attaches the click handler a moment later.

---

## 8. Where Hydration Happens and Where It Does Not

**Hydration happens for:**
- Client Components in the App Router (components marked with the client directive), and all components in the Pages Router.
- Any interactive part of a page: buttons, forms, dropdowns, modals, client-side state.

**Hydration does not happen for:**
- Server Components in the App Router. They run only on the server, and their output is sent as HTML plus a serialised description of the tree. No JavaScript for them is shipped to the browser, so there is nothing to hydrate.
- Purely static markup with no interactivity, when it is rendered as Server Components.
- Static content inside a page that has no event handlers or state.

**Real-world scenario:** A news article page. The article body, header and footer are Server Components, so they add no client JavaScript. Only the comment box and the "like" button are Client Components, and only those are hydrated. This keeps the bundle small.

**Interview point:** Hydration cost is the JavaScript download, parse and execution needed to make server HTML interactive. Reducing the amount of client code is often the biggest performance win.

---

## 9. Choosing a Strategy: Decision Guide (Theory)

Ask these questions in order:
1. Does this page's content differ per user or per request? If yes, consider SSR or CSR for the personalised part.
2. Does the content change rarely and is it the same for everyone? If yes, use SSG.
3. Does the content change sometimes but too often for full rebuilds? Use ISR.
4. Does the page need SEO or fast first paint? Prefer SSG, ISR or SSR over CSR.
5. Is the page mostly an interactive tool behind a login? CSR or SSR for the shell is usually fine.
6. Can parts of the page be Server Components? Keep as much as possible on the server, and make only the interactive parts Client Components.

Often a single page mixes strategies. A product page might be ISR for the product details, dynamic for the user's cart count, and client-side for the reviews form.

---

## 10. Quick Recap
- CSR: HTML built in the browser. Good for logged-in, interactive tools.
- SSG: HTML built at build time. Good for content that is the same for everyone and changes rarely.
- SSR: HTML built per request. Good for fresh, personalised pages.
- ISR: static pages regenerated in the background. Good for large catalogues that change sometimes.
- Hydration: attaching interactivity to existing HTML. It happens for Client Components, not for Server Components.
- Next.js: App Router defaults to Server Components, static where possible, dynamic when request-time data is used. Client Components are marked explicitly.
