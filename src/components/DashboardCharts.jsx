// src/components/DashboardCharts.jsx
import React, { useMemo, useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend // Added Legend back
} from 'recharts';
import { formatCurrency } from '../utils/financeUtils';

const DashboardCharts = ({ trendData, categoryData }) => {
  
  const [activeLine, setActiveLine] = useState(null);

  const totalExpense = useMemo(() => {
    return categoryData.reduce((sum, item) => sum + item.value, 0);
  }, [categoryData]);

  // Handle line chart legend clicks
  const handleLegendClick = (e) => {
    const { dataKey } = e;
    if (activeLine === dataKey) {
      setActiveLine(null);
    } else {
      setActiveLine(dataKey);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
      
      {/* --- LINE CHART --- */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col transition-all duration-300">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Income vs Expenses</h3>
        <div className="flex-1 min-h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" strokeOpacity={0.2} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={(value) => formatCurrency(value)} dx={-10} />
              
              <Tooltip 
                formatter={(value) => formatCurrency(value)}
                contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(15, 23, 42, 0.95)', color: '#fff' }}
                itemStyle={{ color: '#e2e8f0', fontWeight: 'bold' }}
              />
              
              {/* RESTORED: Clickable Legend */}
              <Legend 
                verticalAlign="top" 
                height={36} 
                iconType="circle" 
                onClick={handleLegendClick} 
                wrapperStyle={{ cursor: 'pointer' }}
              />
              
              <Line 
                name="Income" 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                strokeWidth={4} 
                dot={false} 
                activeDot={{ r: 8, strokeWidth: 0 }} 
                strokeOpacity={activeLine && activeLine !== 'income' ? 0.2 : 1} 
              />
              <Line 
                name="Expense" 
                type="monotone" 
                dataKey="expense" 
                stroke="#f43f5e" 
                strokeWidth={4} 
                dot={false} 
                activeDot={{ r: 8, strokeWidth: 0 }} 
                strokeOpacity={activeLine && activeLine !== 'expense' ? 0.2 : 1} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* --- PIE CHART --- */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col transition-all duration-300">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Spending Breakdown</h3>
        <p className="text-sm text-slate-500 mb-4">Where your money went</p>
        
        <div className="flex-1 min-h-[280px] flex items-center justify-center">
          <div className="flex flex-col sm:flex-row items-center justify-between w-full h-full gap-6">

            {/* SVG PIE AREA */}
            <div className="flex-1 h-64 sm:h-full relative w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={80} // Thoda balance adjust kiya
                    outerRadius={105}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={10}
                    cx="50%"
                    cy="50%"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  
                  {/* RESTORED: Hover Tooltip for slices */}
                  <Tooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(15, 23, 42, 0.95)', color: '#fff' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* YOUR PRO HACK: HTML Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase font-bold mb-1">
                  Total Spend
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatCurrency(totalExpense)}
                </span>
              </div>
            </div>

            {/* UPGRADED: Custom Legend with Amounts */}
            <div className="flex flex-col gap-4 sm:ml-4 w-full sm:w-auto">
              {categoryData.map((item, i) => (
                <div key={i} className="flex sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-1 p-2 sm:p-0 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.name}
                    </span>
                  </div>
                  {/* Amount right below the label (or right aligned on mobile) */}
                  <span className="text-base font-bold text-slate-900 dark:text-white sm:pl-5">
                    {formatCurrency(item.value)}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default DashboardCharts;