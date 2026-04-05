import React, { useState, useMemo } from 'react';
import Header from './components/Header.jsx';
import MetricCards from './components/MetricCards.jsx';
import VisualInsights from './components/VisualInsights.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import { initialTransactions } from './data/mockData.js';

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState('viewer');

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
    
    const chartData = Object.keys(grouped).map(key => ({ name: key, value: grouped[key] })).sort((a,b) => b.value - a.value);
    const maxExpense = chartData.reduce((max, item) => Math.max(max, item.value), 0);
    const highestCategory = chartData.length > 0 ? chartData[0].name : 'None';

    return { data: chartData, max: maxExpense, highest: highestCategory };
  }, [transactions]);

  const handleAddTransaction = (data) => {
    const newTx = { id: Date.now(), amount: Number(data.amount), category: data.category, type: data.type, date: data.date };
    setTransactions([newTx, ...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans selection:bg-indigo-100">
      <div className="max-w-6xl mx-auto">
        <Header role={role} setRole={setRole} />
        <MetricCards totals={totals} />
        <VisualInsights expensesByCategory={expensesByCategory} totals={totals} />
        <TransactionTable 
          transactions={transactions} 
          role={role} 
          onAdd={handleAddTransaction} 
          onDelete={handleDeleteTransaction} 
        />
      </div>
    </div>
  );
}