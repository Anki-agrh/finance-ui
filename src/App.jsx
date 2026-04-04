// src/App.jsx
import React, { useState, useEffect, useMemo } from 'react';

// --- NEW: TOAST NOTIFICATIONS IMPORT ---
import { Toaster, toast } from 'react-hot-toast';

// 1. Logic & Data
import { TRANSACTIONS } from './data/mockData';
import { generateTrendData, generateCategoryData } from './utils/financeUtils';

// 2. Components
import SummaryCard from './components/SummaryCard';
import TransactionTable from './components/TransactionTable'; 
import DashboardCharts from './components/DashboardCharts';
import AddTransactionModal from './components/AddTransactionModal';
import ParticleIntro from './components/ParticleIntro';

// 3. Icons
import { Wallet, TrendingUp, TrendingDown, Plus, Download, Upload, Sun, Moon } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState(TRANSACTIONS);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [role, setRole] = useState(() => localStorage.getItem('user-role') || 'admin');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Theme Management
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Role Management
  useEffect(() => {
    localStorage.setItem('user-role', role);
  }, [role]);

  // --- CALCULATIONS ---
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

  const trendData = useMemo(() => generateTrendData(transactions), [transactions]);
  const categoryData = useMemo(() => generateCategoryData(transactions), [transactions]);


  // --- HANDLERS ---
  const exportToCSV = () => {
    const headers = "Date,Category,Type,Amount\n";
    const rows = transactions.map(t => `${t.date},${t.category},${t.type},${t.amount}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    
    // Toast for CSV Export
    toast.success('CSV Exported Successfully!', {
      style: { borderRadius: '10px', background: '#3b82f6', color: '#fff' }
    });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files; 
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split('\n').filter(row => row.trim() !== '');
      const dataRows = rows.slice(1); 
      const newTransactions = dataRows.map((row, index) => {
        const [date, category, type, amount] = row.split(',');
        return {
          id: Date.now() + index,
          date: date?.trim(),
          category: category?.trim(),
          type: type?.trim(),
          amount: parseFloat(amount?.trim() || 0)
        };
      });
      setTransactions(prevData => [...newTransactions, ...prevData]);
      
      // Toast for CSV Import
      toast.success(`${newTransactions.length} Transactions Imported!`, {
        style: { borderRadius: '10px', background: '#10b981', color: '#fff' }
      });
    };
    reader.readAsText(file);
    event.target.value = null; 
  };

  const handleDeleteTransaction = (idToRemove) => {
    setTransactions(transactions.filter(t => t.id !== idToRemove));
    
    // --- NEW: DELETE TOAST ---
    toast.error('Transaction deleted', {
      style: { borderRadius: '10px', background: '#333', color: '#fff' }
    });
  };

  // --- RENDER ---

  // LOADING STATE
  if (isLoading) {
    return <ParticleIntro onComplete={() => setIsLoading(false)} speed={0.015} duration={6000} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 p-8 text-gray-900 dark:text-white transition-colors duration-300">
      
      {/* --- NEW: THE TOASTER COMPONENT --- */}
      <Toaster position="bottom-right" reverseOrder={false} />

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 max-w-7xl mx-auto gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Finance Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Welcome back, <span className="font-semibold text-slate-700 dark:text-gray-300 capitalize">{role}</span></p>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 shadow-sm rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95"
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

          <button onClick={exportToCSV} className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 shadow-sm rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95">
            <Download size={16} /> Export CSV
          </button>

          {role === 'admin' && (
            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 dark:hover:bg-blue-500 transition-all shadow-md active:scale-95">
              <Plus size={18} /> Add Transaction
            </button>
          )}

          <button onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')} className="px-5 py-2.5 bg-slate-900 dark:bg-slate-700 text-white shadow-sm rounded-xl text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-600 transition-all active:scale-95">
            Switch to {role === 'admin' ? 'Viewer' : 'Admin'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <SummaryCard title="Total Balance" amount={dynamicSummary.totalBalance} icon={Wallet} colorClass="bg-blue-600" />
          <SummaryCard title="Total Income" amount={dynamicSummary.totalIncome} icon={TrendingUp} colorClass="bg-emerald-600" />
          <SummaryCard title="Total Expenses" amount={dynamicSummary.totalExpenses} icon={TrendingDown} colorClass="bg-rose-600" />
        </div>

        <DashboardCharts trendData={trendData} categoryData={categoryData} />

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-300">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Recent Transactions</h2>
          <TransactionTable transactions={transactions} role={role} onDelete={handleDeleteTransaction} />
        </div>
      </main>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddTransaction={(newTx) => {
          // --- NEW: SUCCESS TOAST ON ADD ---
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