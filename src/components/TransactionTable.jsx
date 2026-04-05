import React, { useState, useMemo } from 'react';
import { TrashIcon } from './Icons.jsx';

export default function TransactionTable({ transactions, role, onAdd, onDelete }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [formData, setFormData] = useState({ date: '', amount: '', category: '', type: 'expense' });

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => filter === 'all' || t.type === filter)
      .filter(t => t.category.toLowerCase().includes(search.toLowerCase()));
  }, [transactions, filter, search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.category || !formData.date) return;
    onAdd(formData);
    setFormData({ date: '', amount: '', category: '', type: 'expense' });
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
        <h3 className="text-lg font-bold text-slate-900">Recent Transactions</h3>
        <div className="flex gap-3 w-full sm:w-auto">
          <input type="text" placeholder="Search..." className="px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm w-full shadow-sm" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="px-4 py-2 bg-white border border-slate-200 rounded-xl outline-none text-sm font-medium text-slate-700 shadow-sm cursor-pointer" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {role === 'admin' && (
        <form onSubmit={handleSubmit} className="p-6 bg-indigo-50/30 border-b border-slate-100 flex flex-wrap gap-4 items-end">
          <div className="flex flex-col flex-1 min-w-[140px]">
            <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Date</label>
            <input type="date" required className="p-2.5 text-sm border border-slate-200 rounded-xl bg-white shadow-sm" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <div className="flex flex-col flex-1 min-w-[140px]">
            <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Amount</label>
            <input type="number" required placeholder="0.00" className="p-2.5 text-sm border border-slate-200 rounded-xl bg-white shadow-sm" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
          </div>
          <div className="flex flex-col flex-1 min-w-[140px]">
            <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Category</label>
            <input type="text" required placeholder="e.g. Utilities" className="p-2.5 text-sm border border-slate-200 rounded-xl bg-white shadow-sm" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
          </div>
          <div className="flex flex-col flex-1 min-w-[140px]">
            <label className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Type</label>
            <select className="p-2.5 text-sm border border-slate-200 rounded-xl bg-white shadow-sm font-medium text-slate-700" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <button type="submit" className="bg-indigo-600 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm hover:bg-indigo-700 text-sm cursor-pointer">Add Record</button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-white border-b border-slate-100 text-slate-400 uppercase text-[11px] font-extrabold tracking-wider">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Amount</th>
              {role === 'admin' && <th className="px-6 py-4 text-center">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-4 text-slate-500 font-medium">{tx.date}</td>
                <td className="px-6 py-4 font-bold text-slate-900">{tx.category}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 border ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${tx.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    {tx.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold tabular-nums text-base text-slate-900">
                  {tx.type === 'income' ? '+' : '-'}${Number(tx.amount).toLocaleString()}
                </td>
                {role === 'admin' && (
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => onDelete(tx.id)} className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"><TrashIcon /></button>
                  </td>
                )}
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500 font-medium">No transactions match your criteria.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}