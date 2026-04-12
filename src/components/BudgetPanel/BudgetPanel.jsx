import React from 'react';
import { formatCurrency } from '../../utils/finance';

const BudgetPanel = ({ monthlyBudget, budgetUsed, budgetDraft, setBudgetDraft, recommendedBudget, onUseRecommended, onSaveBudget }) => {
  const budgetRemaining = monthlyBudget - budgetUsed;
  const usedPercent = monthlyBudget > 0 ? Math.min(100, Math.max(0, (budgetUsed / monthlyBudget) * 100)) : 0;
  const overBudget = budgetUsed > monthlyBudget;
  const isBelowRecommended = monthlyBudget < recommendedBudget;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-300 mb-10">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-[0.22em] mb-2">Budget Tracker</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Monthly Spending Plan</h2>
        </div>
        <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-3 text-sm text-slate-600 dark:text-slate-300">
          {overBudget ? 'Over budget' : 'On track'} • {Math.round(usedPercent)}% used
        </div>
      </div>

      <div className={`rounded-3xl p-4 mb-6 border ${isBelowRecommended ? 'border-amber-200 bg-amber-50 dark:border-amber-900/30 dark:bg-amber-950/20' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950'}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {isBelowRecommended ? 'Based on your income, consider a slightly higher budget.' : 'Your current budget is aligned with income expectations.'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Recommended budget: {formatCurrency(recommendedBudget)}
            </p>
          </div>
          {isBelowRecommended && (
            <button
              type="button"
              onClick={onUseRecommended}
              className="rounded-2xl bg-amber-500 text-white px-4 py-2 text-sm font-semibold hover:bg-amber-600 transition-all active:scale-95"
            >
              Apply recommendation
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-3xl bg-slate-50 dark:bg-slate-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-500 dark:text-gray-400">Budget</p>
          <p className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(monthlyBudget)}</p>
        </div>
        <div className="rounded-3xl bg-slate-50 dark:bg-slate-950 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-500 dark:text-gray-400">Spent</p>
          <p className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(budgetUsed)}</p>
        </div>
        <div className={`rounded-3xl p-4 ${overBudget ? 'bg-rose-50 dark:bg-rose-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-500 dark:text-gray-400">Remaining</p>
          <p className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(budgetRemaining)}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${overBudget ? 'bg-rose-500' : 'bg-emerald-500'}`}
            style={{ width: `${usedPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-center">
          <label className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
            Set monthly budget
            <input
              type="number"
              min="0"
              value={budgetDraft}
              onChange={(e) => setBudgetDraft(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </label>

          <button
            type="button"
            onClick={onSaveBudget}
            className="w-full sm:w-auto rounded-2xl bg-blue-600 text-white px-5 py-3 font-semibold hover:bg-blue-700 transition-all active:scale-95"
          >
            Save Budget
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetPanel;
