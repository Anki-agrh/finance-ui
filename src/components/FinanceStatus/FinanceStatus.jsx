import React from 'react';
import { formatCurrency } from '../../utils/finance';

const FinanceStatus = ({ dynamicSummary, categoryData, savingsGoalPercent }) => {
  const savedAmount = dynamicSummary.totalIncome - dynamicSummary.totalExpenses;
  const savingsGoal = dynamicSummary.totalIncome * savingsGoalPercent;
  const progress = savingsGoal > 0 ? Math.min(100, Math.max(0, (savedAmount / savingsGoal) * 100)) : 0;
  const formattedProgress = `${Math.round(progress)}%`;
  const topCategories = categoryData.slice(0, 3);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">
      <div className="bg-gradient-to-br from-sky-600 to-cyan-500 text-white rounded-3xl shadow-xl p-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.22),_transparent_40%)] pointer-events-none" />
        <div className="relative z-10">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-100/70">Savings Goal</p>
          <h2 className="mt-3 text-3xl font-bold">Keep momentum going</h2>
          <p className="mt-3 text-sm text-sky-100/80 max-w-xl">
            You have saved {formatCurrency(savedAmount)} so far this month. Reach {Math.round(savingsGoalPercent * 100)}% of your income as a savings target to build a stronger budget.
          </p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-2 text-sm text-sky-100/90">
              <span>Progress toward goal</span>
              <span className="font-semibold">{formattedProgress}</span>
            </div>
            <div className="h-3 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full rounded-full bg-white shadow-sm transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-sky-100/90">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.2em]">Income</p>
              <p className="mt-2 font-semibold text-lg">{formatCurrency(dynamicSummary.totalIncome)}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.2em]">Expenses</p>
              <p className="mt-2 font-semibold text-lg">{formatCurrency(dynamicSummary.totalExpenses)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-300">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em]">Top Expenses</p>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Where it went</h3>
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-[0.24em]">
            Expense focus
          </div>
        </div>

        <div className="space-y-4">
          {topCategories.length > 0 ? (
            topCategories.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between gap-4 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{Math.round((item.value / dynamicSummary.totalExpenses) * 100)}% of expenses</p>
                  </div>
                </div>
                <p className="font-semibold text-slate-900 dark:text-white">{formatCurrency(item.value)}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">No expense categories available yet. Add a transaction to populate this list.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FinanceStatus;
