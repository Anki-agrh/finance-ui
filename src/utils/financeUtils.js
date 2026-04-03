// src/utils/financeUtils.js

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const generateTrendData = (transactions) => {
  const groupedData = {};

  transactions.forEach((txn) => {
    if (!groupedData[txn.date]) {
      groupedData[txn.date] = { name: txn.date, income: 0, expense: 0 };
    }
    if (txn.type === 'income') {
      groupedData[txn.date].income += txn.amount;
    } else if (txn.type === 'expense') {
      groupedData[txn.date].expense += txn.amount;
    }
  });

  // Sort by date so the Line Chart always goes left to right chronologically
  return Object.values(groupedData).sort((a, b) => new Date(a.name) - new Date(b.name));
};

export const generateCategoryData = (transactions) => {
  const groupedData = {};
  const COLORS = ['#10b981', '#f43f5e', '#3b82f6', '#f59e0b', '#8b5cf6']; 

  transactions.forEach((txn) => {
    if (txn.type === 'expense') {
      if (!groupedData[txn.category]) {
        groupedData[txn.category] = 0;
      }
      groupedData[txn.category] += txn.amount;
    }
  });

  return Object.keys(groupedData).map((key, index) => ({
    name: key,
    value: groupedData[key],
    color: COLORS[index % COLORS.length]
  }));
};