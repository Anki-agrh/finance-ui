// src/components/TransactionTable.jsx
import React, { useState, useEffect } from 'react';
import { Search, Trash2, ChevronLeft, ChevronRight, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/financeUtils';

const TransactionTable = ({ transactions, role, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState('all'); 

  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; 

  // Step 1: Filter the data first
  const filteredData = transactions.filter(item => {
    const matchesSearch = item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || item.type === activeTab;
    return matchesSearch && matchesTab;
  });

  // Step 2: Reset to Page 1 if search/tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);

  // Step 3: Calculate slice for current page
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // --- THE "ABSOLUTE EMPTY STATE" ---
  // Agar ek bhi transaction nahi hai (e.g. naya user)
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
        <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full mb-4">
          <Wallet size={40} className="text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No Transactions Yet</h3>
        <p className="text-slate-500 max-w-sm">
          Your dashboard is looking a little empty. Add your first income or expense to see the magic happen!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      
      {/* SEARCH BAR & TABS */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        
        {/* SEARCH */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-200 dark:border-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
          />
        </div>

        {/* TABS */}
        <div className="flex gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-xl w-fit transition-colors">
          {['all', 'income', 'expense'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm capitalize transition-all duration-200 ${
                activeTab === tab 
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm font-semibold' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="overflow-x-auto border border-gray-100 dark:border-slate-700 rounded-xl transition-colors">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-700 transition-colors">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Amount</th>
              {role === 'admin' && <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Actions</th>}
            </tr>
          </thead>
          
          <tbody className="divide-y divide-gray-50 dark:divide-slate-700/50">
            {currentItems.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors duration-150 hover:scale-[1.01] cursor-pointer">
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{t.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white capitalize">{t.category}</td>
                <td className="px-6 py-4 text-sm capitalize">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    t.type === 'income' 
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' 
                      : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                  }`}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-6 py-4 text-sm font-bold text-right ${
                  t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {/* FIXED: Using our standard formatter here */}
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                
                {role === 'admin' && (
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); 
                        onDelete(t.id);
                      }}
                      className="text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors duration-200 active:scale-90 p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* THE "SEARCH NOT FOUND" STATE */}
        {filteredData.length === 0 && (
          <div className="p-10 text-center flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
            <Search size={32} className="mb-3 opacity-50" />
            <p>No transactions found matching your search.</p>
          </div>
        )}
      </div>

      {/* --- PAGINATION CONTROLS --- */}
      {filteredData.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between pt-4 gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{startIndex + 1}</span> to <span className="font-semibold text-gray-900 dark:text-white">{Math.min(startIndex + itemsPerPage, filteredData.length)}</span> of <span className="font-semibold text-gray-900 dark:text-white">{filteredData.length}</span> results
          </p>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[80px] text-center">
              Page {currentPage} of {totalPages}
            </span>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default TransactionTable;