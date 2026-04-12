# Finance Dashboard UI

A responsive finance dashboard built with **React**, **Vite**, and **Tailwind CSS v4**.

## What’s Included
This app is organized with a modern folder structure and component-driven architecture.

### Core features
- **Transaction management** with add, delete, import, and export flows
- **Role-based UI** with admin/viewer permissions
- **Interactive charts** for income vs expenses and category breakdowns
- **Savings insights** with a goal tracker panel
- **Monthly budget planner** with recommendation and one-click adoption
- **Responsive layout** that adapts from mobile to desktop

## Project Structure
- `src/components/` — feature-focused components
- `src/components/FinanceStatus/` — savings and category insights
- `src/components/BudgetPanel/` — monthly budget planning
- `src/components/TransactionTable/` — searchable/paginated transaction list
- `src/data/transactions.js` — sample transaction seed data
- `src/utils/finance.js` — formatting and chart helper logic
- `src/styles/globals.css` — global styling imports

## Tech Stack
- **React 19**
- **Vite**
- **Tailwind CSS v4**
- **Recharts** for charts
- **Lucide React** for icons
- **react-hot-toast** for notifications

## Installation & Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Notes
- Budget settings are persisted in `localStorage`
- The dashboard is designed for fast iteration and easy UI expansion
- New components are added as feature folders for cleaner scalability
