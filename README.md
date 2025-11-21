# CarShowroom Pro - Frontend (Vite + React)

This is a starter implementation for the **CarShowroom Pro** frontend capstone assignment.
It includes core features required by the assignment:
- Inventory CRUD saved to localStorage
- Vehicle detail view with financing estimator
- Customers, Appointments, Sales (simulated)
- Authentication simulation (Sign In) and protected routes
- Theme toggle (light/dark) stored in localStorage
- Custom hooks: useLocalStorage, useDebouncedSearch
- Routing using React Router v6
- Bootstrap for styling (CDN)

## How to run

1. Extract the ZIP and open terminal in the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown (usually http://localhost:5173)

## Project structure (important files)
- `src/contexts` - AuthContext, InventoryContext
- `src/hooks` - useLocalStorage, useDebouncedSearch
- `src/pages` - Dashboard, Inventory, VehicleDetail, Customers, Appointments, Sales, SignIn
- `src/components` - Navbar, Sidebar, VehicleCard, VehicleForm, ThemeToggle, ProtectedRoute
- `index.html` uses Bootstrap CDN

## Notes
- This is a frontend-only project. All data persists to `localStorage`.
- The Sign In is simulated — any email/password works.
- Extend the project by adding image upload previews, CSV import/export, charts, tests.

## Submission
Follow instructor guidelines. Add screenshots or recordings to the repo, and write a short 2-page architecture note describing Context and hooks used.

