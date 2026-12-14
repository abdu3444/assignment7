# Assignment 7 – Mini Shop (React Router, Context, Zustand, custom hooks)

**Student:** Abdurrahman Gözen – 230408029
**Course:** CMP309 Web Programming

## How to run
```
npm install
npm run dev
```
Open the address Vite prints (usually http://localhost:5173). Products come from the public
DummyJSON API, so an internet connection is needed.

**Demo account:** username `230408029@st.biruni.edu.tr`, password `demo123456`.

## File organization
```
src/
├─ api/
│  ├─ productsApi.js      fetchProducts(signal), fetchProduct(id, signal); non-OK status -> Error
│  └─ authApi.js          login(username, password): resolves { username } after 500 ms or rejects
├─ hooks/
│  ├─ useFetch.js         loading / error / data with useReducer, aborts stale requests
│  └─ useLocalStorage.js  [value, setValue] like useState, saved in localStorage
├─ context/
│  └─ AuthContext.jsx     AuthProvider (useReducer: LOGGED_IN / LOGGED_OUT) and useAuth()
├─ store/
│  └─ cartStore.js        Zustand store: items + addItem / removeItem / setQuantity / clear,
│                         persistence with store.subscribe, selectors for count and total
├─ components/
│  ├─ Layout.jsx          NavBar + <Outlet /> + footer, theme class on the wrapper
│  ├─ NavBar.jsx          NavLinks (active style), cart count, theme toggle, login/logout
│  ├─ ProductCard.jsx     One product in the grid
│  └─ ProtectedRoute.jsx  Redirects to /login and remembers the requested page
├─ pages/
│  ├─ Home.jsx, ProductList.jsx, ProductDetail.jsx, Cart.jsx, Login.jsx, NotFound.jsx
├─ App.jsx                Routes (products routes are nested under /products)
├─ main.jsx
└─ index.css              Styles and the light/dark CSS custom properties
```

## Routes
| Path | Page | Access |
|---|---|---|
| `/` | Home | public |
| `/products` | ProductList | public |
| `/products/:id` | ProductDetail | public |
| `/cart` | Cart | signed-in users only |
| `/login` | Login | public |
| `*` | NotFound (inside the layout) | public |

## Reasoning questions

**State choices.**
- *Signed-in user:* in `AuthContext` (Context + useReducer). It changes rarely and many parts of
  the tree need it (NavBar, ProtectedRoute, Login), so Context is a simple way to share it.
- *Cart:* in the Zustand store. It changes often and is read by several components that are far
  apart; selectors let each component re-render only for the part it uses.
- *Filter values:* in the URL query string (`useSearchParams`). This makes the filtered view
  shareable by link and it survives a refresh; React state would be lost.
- *Product list:* local to the page through `useFetch`. It is server data that only that page
  needs, and it is loaded again when the page is opened.
- *Theme:* `useLocalStorage` in the Layout, because it is a small UI preference that must survive
  reloads and is used only to set a class on the wrapper.

**Context versus store.** The user is read by a few components and changes only on login and
logout, so the re-renders caused by Context do not matter. The cart changes on every click; if it
were in Context, every consumer of that Context would re-render on every change, even if it only
needs the count or one action. With Zustand selectors, the NavBar re-renders only when the count
changes and the Add to cart button never re-renders. If the user were in Zustand it would still
work, but it would add a global store for something Context already handles well.

**Custom hooks.** `useFetch` shares the *logic*: the reducer with the three states, the
`AbortController`, cancelling when the inputs change or the component unmounts, and ignoring the
`AbortError`. It does not share *state*: ProductList and ProductDetail each get their own
`loading`/`error`/`data`, because every call of a hook creates new state in the component that
calls it.

**Route parameters.** `useParams()` always returns strings, so `id` is `"3"`, not `3`. It mattered
in two places: the "next product" link needs `Number(id) + 1` (otherwise `"3" + 1` gives `"31"`),
and the cart compares ids with `===`, so I store `product.id` from the API response (a number) and
not the URL string.

**Protected routes.** ProtectedRoute only hides the page in the browser. Anyone can change the
JavaScript, edit the state in DevTools, or call an API directly. Real security must be done on a
server: the server checks a session or a signed token on every request and refuses the data if
the user is not allowed. Client-side protection is only for user experience.

**Deep links.** A plain static server looks for a file at `/products/3`; there is no such file,
so it answers 404 and the app never loads. The Vite development server has a "history API
fallback": for unknown paths it returns `index.html`, then React Router reads the URL and shows
the right page. On a real host the same fallback (rewrite all paths to `index.html`) must be
configured.

## Self-study notes
- **Updating one query parameter without losing the others:** `setSearchParams` accepts a
  function. I copy the previous params with `new URLSearchParams(prev)`, then `set` or `delete`
  only one key. I pass `{ replace: true }` so typing in the search box does not create one history
  entry per letter.
- **Initialising the store from localStorage safely:** `JSON.parse` throws on corrupted text, and
  `localStorage` can be unavailable. `loadItems()` wraps everything in `try/catch`, checks that the
  value is an array and keeps only items with the right shape; otherwise it starts with `[]`.
  Saving is done with `useCartStore.subscribe(...)` outside React, and only when `items` changed.
- **Light/dark theme:** the wrapper gets the class `theme-light` or `theme-dark`; each class defines
  CSS custom properties (`--bg`, `--text`, …) and every rule uses `var(...)`, so switching the class
  changes the whole page.
- **Zustand selectors:** a selector that returns a new object or array on every call causes extra
  re-renders, so the NavBar selects a number (`selectItemCount`) and components that only need an
  action select just that function.

## Challenges
- Keeping the filters in the URL instead of state took some time to understand, but it made the
  "share by link" and "refresh" requirements work automatically.
- Remembering that URL parameters are strings.
- Making the login page send the user back to the page they wanted, without leaving `/login` in
  the history (`navigate(from, { replace: true })`).
