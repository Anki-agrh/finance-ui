import React, { useState, useEffect } from 'react';
// NEW: Imported Chevron arrows for our Next/Prev buttons
import { Search, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

const TransactionTable = ({ transactions, role, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState('all'); 

  // --- ENHANCEMENT 7: Pagination State ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Show only 5 items at a time

  // Step 1: Filter the data first (Search + Tabs)
  const filteredData = transactions.filter(item => {
    const matchesSearch = item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || item.type === activeTab;
    return matchesSearch && matchesTab;
  });

  // Step 2: Reset to Page 1 if the user searches for something new
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);

  // Step 3: Calculate the exact slice of data to show on the current page
  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  // WE WILL MAP OVER THIS ARRAY, NOT THE FULL FILTERED DATA!
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        
        {/* SEARCH BAR */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search category..."
            className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-200 dark:border-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* TABS */}
        <div className="flex gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-xl w-fit transition-colors">
          {['all', 'income', 'expense'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm capitalize transition-all duration-200 Rs.{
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
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Category</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase text-right">Amount</th>
              {role === 'admin' && <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase text-center">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-slate-700/50">
            {/* Notice we map over currentItems now, NOT filteredData */}
            {currentItems.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors duration-150 hover:scale-[1.01] cursor-pointer">
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">{t.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{t.category}</td>
                <td className="px-6 py-4 text-sm capitalize">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium Rs.{
                    t.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                  }`}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-6 py-4 text-sm font-bold text-right Rs.{
                  t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {t.type === 'income' ? '+' : '-'}Rs.{t.amount}
                </td>
                
                {role === 'admin' && (
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // Prevents the row hover effect from triggering
                        onDelete(t.id);
                      }}
                      className="text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors duration-200 active:scale-90"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredData.length === 0 && (
          <div className="p-10 text-center text-gray-400 dark:text-gray-500">
            No transactions found.
          </div>
        )}
      </div>

      {/* --- PAGINATION CONTROLS (Only show if there are items) --- */}
      {filteredData.length > 0 && (
        <div className="flex items-center justify-between pt-4">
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
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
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