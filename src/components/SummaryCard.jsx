import React from 'react';
import { formatCurrency } from '../utils/financeUtils'; // Apni util import ki

const SummaryCard = ({ title, amount, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 flex items-center justify-between transition-colors duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95 cursor-pointer ease-out">
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{title}</p>
        
        {/* FIXED: Using our standard currency formatter */}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
          {formatCurrency(amount)}
        </h3>
      </div>
      
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );
};

export default SummaryCard;