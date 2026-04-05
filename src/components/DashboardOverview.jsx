import React, { useMemo } from 'react';

export default function DashboardOverview({ transactions }) {
 
  const totals = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      const val = Number(curr.amount);
      if (curr.type === 'income') acc.income += val;
      else acc.expense += val;
      acc.balance = acc.income - acc.expense;
      return acc;
    }, { income: 0, expense: 0, balance: 0 });
  }, [transactions]);

  
  const expensesByCategory = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
      return acc;
    }, {});
    
    const chartData = Object.keys(grouped).map(key => ({ name: key, value: grouped[key] }));
    const maxExpense = chartData.reduce((max, item) => Math.max(max, item.value), 0);
    
    let highestCategory = chartData.length > 0 
      ? chartData.reduce((prev, curr) => (prev.value > curr.value) ? prev : curr).name 
      : 'None';

    return { data: chartData, max: maxExpense, highest: highestCategory };
  }, [transactions]);

  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500">
          <p className="text-sm font-semibold text-slate-400">Total Balance</p>
          <h2 className="text-3xl font-bold mt-1">${totals.balance.toLocaleString()}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500">
          <p className="text-sm font-semibold text-slate-400">Total Income</p>
          <h2 className="text-3xl font-bold mt-1 text-emerald-600">${totals.income.toLocaleString()}</h2>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-rose-500">
          <p className="text-sm font-semibold text-slate-400">Total Expenses</p>
          <h2 className="text-3xl font-bold mt-1 text-rose-600">${totals.expense.toLocaleString()}</h2>
        </div>
      </div>

     
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-700">Expense Breakdown</h3>
          <div className="space-y-4">
            {expensesByCategory.data.length === 0 ? (
              <p className="text-slate-400 text-sm">No expenses recorded.</p>
            ) : (
              expensesByCategory.data.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-600">{item.name}</span>
                    <span className="font-bold">${item.value}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div 
                      className="bg-indigo-500 h-3 rounded-full transition-all" 
                      style={{ width: `${(item.value / expensesByCategory.max) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl shadow-sm border border-indigo-100">
          <h3 className="text-lg font-bold mb-4 text-indigo-900">💡 Financial Insights</h3>
          <div className="space-y-4 text-indigo-800">
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="text-sm">Highest spending category: <strong className="text-indigo-600 text-base">{expensesByCategory.highest}</strong>.</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="text-sm">You spend approx. <strong className="text-indigo-600 text-base">{totals.income ? Math.round((totals.expense / totals.income) * 100) : 0}%</strong> of your income.</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg">
              <p className="text-sm">
                {totals.balance >= 0 ? "✅ Operating at a surplus. Good job!" : "⚠️ Warning: You are spending more than you earn."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}