// 1. Transactions List
export const TRANSACTIONS = [
  { id: 1, date: '2026-03-28', amount: 5000, category: 'Salary', type: 'income' },
  { id: 2, date: '2026-03-29', amount: 150, category: 'Food', type: 'expense' },
  { id: 3, date: '2026-03-30', amount: 200, category: 'Transport', type: 'expense' },
  { id: 4, date: '2026-04-01', amount: 1200, category: 'Freelance', type: 'income' },
  { id: 5, date: '2026-04-02', amount: 450, category: 'Shopping', type: 'expense' },
];

// 2. Summary Card Totals (This is what was missing!)
export const SUMMARY_DATA = {
  totalBalance: 5400,
  totalIncome: 6200,
  totalExpenses: 800
};

// 3. Line Chart Data
export const TREND_DATA = [
  { name: 'Mon', income: 4000, expense: 2400 },
  { name: 'Tue', income: 3000, expense: 1398 },
  { name: 'Wed', income: 2000, expense: 9800 },
  { name: 'Thu', income: 2780, expense: 3908 },
  { name: 'Fri', income: 1890, expense: 4800 },
  { name: 'Sat', income: 2390, expense: 3800 },
  { name: 'Sun', income: 3490, expense: 4300 },
];

// 4. Pie Chart Data
export const CATEGORY_DATA = [
  { name: 'Housing', value: 1200, color: '#3b82f6' }, 
  { name: 'Food', value: 800, color: '#10b981' },    
  { name: 'Transport', value: 400, color: '#f59e0b' }, 
  { name: 'Entertainment', value: 300, color: '#ec4899' } 
];