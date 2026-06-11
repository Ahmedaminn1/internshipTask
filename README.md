# AuraMarket | Premium Curated Products Dashboard

AuraMarket is a responsive, highly-optimized React and Vite-powered e-commerce storefront dashboard. It integrates the **Fake Store API** to retrieve, filter, sort, and search products dynamically in real-time, utilizing elegant design tokens and performance-centric React architecture.

---

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18 or higher recommended) and npm installed.

### Installation
1. Clone or extract the project directory.
2. Open your terminal in the `internship-task` folder.
3. Install the project dependencies:
   ```bash
   npm install
   ```

### Running the Application

* **Development Mode** (Vite Hot Module Replacement server):
  ```bash
  npm run dev
  ```
  *Note: The server will run on `http://localhost:5173` (or `http://localhost:5174` if port 5173 is occupied).*

* **Building for Production**:
  ```bash
  npm run build
  ```

* **Previewing the Production Build**:
  ```bash
  npm run preview
  ```

---

## Technical Stack & Design Choices

Rather than bloating the application with heavy third-party packages, we chose a **lightweight, dependency-free, performance-first approach**:

1. **Vite**: Chosen as the frontend tooling wrapper because of its instant hot module reloading (HMR) and highly-optimized Rollup production bundling.
2. **Native Fetch API**: Instead of adding `Axios` which increases bundle size, we used the browser's native `Fetch` API encapsulated inside custom service calls to fetch product listings.
3. **CSS3 Custom Properties (Variables)**: Opted for Vanilla CSS3 variables over `Tailwind` or `Sass`. This provided maximum design control, allowed us to implement native `@media (prefers-color-scheme: dark)` dark mode transitions seamlessly, and avoided runtime styling computation overhead.
4. **Inline SVG Icons**: Handcrafted standard inline SVG vector icons instead of loading icon libraries (like `Lucide` or `FontAwesome`), keeping the markup clean and the network request payload minimal.

---

## Specific Challenges & Solutions

### Challenge 1: Unnecessary Product Card Re-renders
* **The Problem**: Whenever a user typed in the search bar, the search query state updated, triggering a re-render of the parent `Home.jsx` component. By default, this caused all 20+ loaded product cards in the grid to re-render, leading to potential input lag.
* **The Solution**: We wrapped the `Card.jsx` component inside `React.memo()`. Because filtering the product array does not mutate the individual product object references, a shallow prop comparison is sufficient. Cards that match the filter remain reference-identical and completely bypass re-rendering.

### Challenge 2: Repeated Computation of Filters & Sorting
* **The Problem**: Running string search checks and array sort functions on every minor component update is inefficient.
* **The Solution**: We consolidated the search query checking, category pill filtration, and sorting rules into a single `useMemo` block in `Home.jsx`. Calculations are cached and only re-execute when `products`, `searchQuery`, `selectedCategory`, or `sortBy` states change.

### Challenge 3: Asynchronous Fetch Race Conditions & Unmounted State Memory Leaks
* **The Problem**: If a user quickly switches categories or exits the dashboard, pending network requests could resolve after the component is unmounted or in an incorrect order, causing state update bugs.
* **The Solution**: We built a custom `useFetch` hook that instantiates an `AbortController`. The abort signal is passed directly to the fetch calls. If the component unmounts or a new fetch is triggered, the cleanup function invokes `abort()`, preventing race conditions.
