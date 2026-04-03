# 💰 Finance Dashboard UI

A high-performance, responsive finance tracking interface built with **React**, **Vite**, and **Tailwind CSS v4**.

## 🚀 Architectural Overview
This project follows a **Component-Driven Development (CDD)** pattern. Instead of a monolithic file, the UI is broken into atomic pieces to ensure reusability and maintainability.

### Key Logic & Features:
* **State Management:** Uses React `useState` to manage user roles (RBAC) and real-time transaction filtering.
* **Filtering Logic:** Implements an Rs.O(n)Rs. search algorithm to filter transactions by category without mutating the original data source.
* **Responsive Design:** Utilizes a mobile-first grid system (`grid-cols-1 md:grid-cols-3`) to ensure accessibility on all devices.
* **Role-Based UI:** Demonstrates conditional rendering where the "Add Transaction" and "Delete" actions are strictly restricted to the `Admin` role.

## 🛠️ Tech Stack
- **React 19** (Functional Components & Hooks)
- **Tailwind CSS v4** (Modern CSS engine)
- **Lucide React** (Consistent iconography)
- **Recharts** (SVG-based data visualization)

## 📦 Installation & Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`