import React, { useState, useEffect, useMemo } from 'react';
import { Toaster, toast } from 'react-hot-toast';

// --- Utilities & Mock Data ---
import { TRANSACTIONS } from './data/transactions';
import { generateTrendData, generateCategoryData } from './utils/finance';

// --- Components ---
import { SummaryCard, TransactionTable, DashboardCharts, FinanceStatus, BudgetPanel, AddTransactionModal, ParticleIntro } from './components';

// --- Assets/Icons ---
import { Wallet, TrendingUp, TrendingDown, Plus, Download, Upload, Sun, Moon } from 'lucide-react';

/**
 * Main Application Component
 * Handles global state management, theme switching, and core business logic for the Finance Dashboard.
 */
function App() {
  // 1. GLOBAL STATE MANAGEMENT
 
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState(TRANSACTIONS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lazy initialization for localStorage to prevent synchronous blocking on initial render
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [role, setRole] = useState(() => localStorage.getItem('user-role') || 'admin');
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const value = localStorage.getItem('monthly-budget');
    return value ? parseFloat(value) : 2000;
  });
  const [budgetDraft, setBudgetDraft] = useState(() => localStorage.getItem('monthly-budget') || '2000');

  // 2. SIDE EFFECTS (DOM & Browser APIs)
  
  // Syncs theme state with the DOM wrapper and persists to localStorage
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Persists user role to localStorage
  useEffect(() => {
    localStorage.setItem('user-role', role);
  }, [role]);

  // Persists monthly budget to localStorage
  useEffect(() => {
    localStorage.setItem('monthly-budget', monthlyBudget.toString());
  }, [monthlyBudget]);

  // 3. DERIVED STATE & MEMOIZATION
  
  /**
   * Calculates total summary metrics.
   * Wrapped in useMemo to prevent unnecessary recalculations on unrelated re-renders.
   * Time Complexity: $O(N)$ where N is the number of transactions.
   * Space Complexity: $O(1)$ constant auxiliary space.
   */
  const dynamicSummary = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      if (curr.type === 'income') {
        acc.totalIncome += curr.amount;
        acc.totalBalance += curr.amount;
      } else {
        acc.totalExpenses += curr.amount;
        acc.totalBalance -= curr.amount;
      }
      return acc;
    }, { totalBalance: 0, totalIncome: 0, totalExpenses: 0 });
  }, [transactions]);

  // Memoized chart data transformations
  const trendData = useMemo(() => generateTrendData(transactions), [transactions]);
  const categoryData = useMemo(() => generateCategoryData(transactions), [transactions]);

  const recommendedBudget = useMemo(() => {
    const suggested = Math.round(dynamicSummary.totalIncome * 0.3);
    return Math.max(1200, suggested);
  }, [dynamicSummary.totalIncome]);

  const handleUseRecommendedBudget = () => {
    setMonthlyBudget(recommendedBudget);
    setBudgetDraft(recommendedBudget.toString());
    toast.success('Recommended budget applied!', {
      style: { borderRadius: '10px', background: '#10b981', color: '#fff' }
    });
  };

  // 4. EVENT HANDLERS
  
  /**
   * Generates and triggers a download of transactions as a CSV file.
   * Uses Blob API for memory-efficient client-side file generation.
   */
  const exportToCSV = () => {
    const headers = "Date,Category,Type,Amount\n";
    const rows = transactions.map(t => `${t.date},${t.category},${t.type},${t.amount}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    // Create a hidden anchor tag to trigger the native browser download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    
    toast.success('CSV Exported Successfully!', {
      style: { borderRadius: '10px', background: '#3b82f6', color: '#fff' }
    });
  };

  /**
   * Parses an uploaded CSV file and merges it with existing state.
   * Uses asynchronous FileReader API to prevent UI thread blocking during I/O.
   */
  const handleFileUpload = (event) => {
    const file = event.target.files; 
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split('\n').filter(row => row.trim() !== '');
      const dataRows = rows.slice(1); // Skip headers
      
      const newTransactions = dataRows.map((row, index) => {
        const [date, category, type, amount] = row.split(',');
        return {
          id: Date.now() + index, // Generate pseudo-unique ID
          date: date?.trim(),
          category: category?.trim(),
          type: type?.trim(),
          amount: parseFloat(amount?.trim() || 0)
        };
      });
      
      setTransactions(prevData => [...newTransactions, ...prevData]);
      
      toast.success(`${newTransactions.length} Transactions Imported!`, {
        style: { borderRadius: '10px', background: '#10b981', color: '#fff' }
      });
    };
    
    reader.readAsText(file);
    event.target.value = null; // Reset input to allow uploading the same file again
  };

  /**
   * Removes a transaction by ID.
   * Time Complexity: $O(N)$ for the filter operation.
   */
  const handleDeleteTransaction = (idToRemove) => {
    setTransactions(transactions.filter(t => t.id !== idToRemove));
    toast.error('Transaction deleted', {
      style: { borderRadius: '10px', background: '#333', color: '#fff' }
    });
  };

  // ==========================================
  // 5. RENDER PHASE
  // ==========================================

  // Early return pattern for the initial loading sequence
  if (isLoading) {
    return <ParticleIntro onComplete={() => setIsLoading(false)} speed={0.015} duration={6000} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 p-8 text-gray-900 dark:text-white transition-colors duration-300">
      
      {/* Global Notifications Anchor */}
      <Toaster position="bottom-right" reverseOrder={false} />

      {/* --- HEADER --- */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 max-w-7xl mx-auto gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Finance Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Welcome back, <span className="font-semibold text-slate-700 dark:text-gray-300 capitalize">{role}</span></p>
        </div>
        
        {/* Action Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 shadow-sm rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div>
            <input type="file" accept=".csv" id="csvUpload" className="hidden" onChange={handleFileUpload} />
            <label 
              htmlFor="csvUpload"
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 shadow-sm rounded-xl text-sm font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-all cursor-pointer active:scale-95"
            >
              <Upload size={16} /> Import CSV
            </label>
          </div>

          <button 
            onClick={exportToCSV} 
            className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 shadow-sm rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95"
          >
            <Download size={16} /> Export CSV
          </button>

          {/* Conditional rendering based on RBAC (Role-Based Access Control) */}
          {role === 'admin' && (
            <button 
              onClick={() => setIsModalOpen(true)} 
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 transition-all shadow-md active:scale-95"
            >
              <Plus size={18} /> Add Transaction
            </button>
          )}

          <button 
            onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')} 
            className="px-5 py-2.5 bg-slate-900 dark:bg-slate-700 text-white shadow-sm rounded-xl text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-600 transition-all active:scale-95"
          >
            Switch to {role === 'admin' ? 'Viewer' : 'Admin'}
          </button>
        </div>
      </header>

      {/* --- MAIN CONTENT LAYOUT --- */}
      <main className="max-w-7xl mx-auto">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <SummaryCard title="Total Balance" amount={dynamicSummary.totalBalance} icon={Wallet} colorClass="bg-blue-600" />
          <SummaryCard title="Total Income" amount={dynamicSummary.totalIncome} icon={TrendingUp} colorClass="bg-emerald-600" />
          <SummaryCard title="Total Expenses" amount={dynamicSummary.totalExpenses} icon={TrendingDown} colorClass="bg-rose-600" />
        </div>

        <BudgetPanel
          monthlyBudget={monthlyBudget}
          budgetUsed={dynamicSummary.totalExpenses}
          budgetDraft={budgetDraft}
          setBudgetDraft={setBudgetDraft}
          recommendedBudget={recommendedBudget}
          onUseRecommended={handleUseRecommendedBudget}
          onSaveBudget={() => {
            const parsed = parseFloat(budgetDraft);
            if (Number.isNaN(parsed) || parsed < 0) {
              toast.error('Please enter a valid budget amount.', {
                style: { borderRadius: '10px', background: '#ef4444', color: '#fff' }
              });
              return;
            }
            setMonthlyBudget(parsed);
            setBudgetDraft(parsed.toString());
            toast.success('Monthly budget updated!', {
              style: { borderRadius: '10px', background: '#10b981', color: '#fff' }
            });
          }}
        />

        {/* Goal & Category Insights */}
        <FinanceStatus dynamicSummary={dynamicSummary} categoryData={categoryData} savingsGoalPercent={0.25} />

        {/* Data Visualizations */}
        <DashboardCharts trendData={trendData} categoryData={categoryData} />

        {/* Data Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-300">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Recent Transactions</h2>
          <TransactionTable transactions={transactions} role={role} onDelete={handleDeleteTransaction} />
        </div>
      </main>

      {/* --- MODALS --- */}
      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddTransaction={(newTx) => {
          // Optimistic UI update
          setTransactions([newTx, ...transactions]);
          toast.success('Transaction added successfully!', {
            style: { borderRadius: '10px', background: '#10b981', color: '#fff' }
          });
        }} 
      />
    </div>
  );
}

export default App;