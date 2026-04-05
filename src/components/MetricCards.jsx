import React from 'react';
import { WalletIcon, TrendingUpIcon, TrendingDownIcon } from './Icons.jsx';

export default function MetricCards({ totals }) {
  const margin = totals.income > 0 ? ((totals.balance / totals.income) * 100).toFixed(0) : 0;

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 shadow-lg text-white flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-20"><WalletIcon /></div>
        <p className="text-slate-400 font-medium text-sm">Total Balance</p>
        <h2 className="text-4xl font-extrabold mt-2 tracking-tight">${totals.balance.toLocaleString()}</h2>
        <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-between text-sm">
          <span className="text-slate-400">Available Margin</span>
          <span className={`font-medium ${margin >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{margin >= 0 ? '+' : ''}{margin}%</span>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 font-medium text-sm">Total Income</p>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><TrendingUpIcon /></div>
        </div>
        <h2 className="text-3xl font-bold mt-4 text-slate-900">${totals.income.toLocaleString()}</h2>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 font-medium text-sm">Total Expenses</p>
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg"><TrendingDownIcon /></div>
        </div>
        <h2 className="text-3xl font-bold mt-4 text-slate-900">${totals.expense.toLocaleString()}</h2>
      </div>
    </section>
  );
}