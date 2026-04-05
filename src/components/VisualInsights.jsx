import React from 'react';

export default function VisualInsights({ expensesByCategory, totals }) {
  const burnRate = totals.income ? Math.round((totals.expense / totals.income) * 100) : 0;
  const totalExpense = expensesByCategory.data.reduce((sum, item) => sum + item.value, 0);

  
  const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#3b82f6', '#8b5cf6'];

  
  let cumulativePercent = 0;
  const conicStops = expensesByCategory.data.map((item, i) => {
    const percent = (item.value / totalExpense) * 100;
    const start = cumulativePercent;
    const end = cumulativePercent + percent;
    cumulativePercent += percent;
    return `${COLORS[i % COLORS.length]} ${start}% ${end}%`;
  }).join(', ');

  
  const histogramData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    
    amount: Math.abs(Math.sin(i * 0.5) * 100 + Math.random() * 50).toFixed(0)
  }));
  const maxHistogramValue = Math.max(...histogramData.map(d => Number(d.amount)));

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 lg:col-span-2 overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900">Advanced Spending Analysis</h3>
          <p className="text-sm text-slate-500 font-medium mt-1">Categorical breakdown and 30-day activity trend.</p>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-10 flex-1">
          
          
          <div className="flex flex-col items-center justify-center">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 self-start w-full text-center">By Category</h4>
            
            
            <div 
              className="relative w-56 h-56 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 duration-300" 
              style={{ background: `conic-gradient(${conicStops})` }}
            >
              
              <div className="w-40 h-40 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">${totalExpense.toLocaleString()}</span>
              </div>
            </div>
            
            
            <div className="flex flex-wrap justify-center gap-4 mt-8 w-full">
              {expensesByCategory.data.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[i % COLORS.length] }}></span>
                  {item.name} <span className="text-slate-400 font-normal">({(item.value / totalExpense * 100).toFixed(0)}%)</span>
                </div>
              ))}
            </div>
          </div>

          
          <div className="flex flex-col h-full">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">30-Day Trend</h4>
            
            
            <div className="flex-1 flex items-end justify-between gap-1 border-b border-slate-200 pb-2 relative h-48">
              {histogramData.map((data, index) => (
                <div key={index} className="flex flex-col items-center group relative w-full h-full justify-end">
                  
                  
                  <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <div className="bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded whitespace-nowrap shadow-lg">
                      ${data.amount}
                    </div>
                  </div>
                  
                  
                  <div 
                    className="w-full bg-indigo-500/80 hover:bg-indigo-600 rounded-t-sm transition-all duration-300 shadow-sm cursor-crosshair"
                    style={{ 
                      height: `${(Number(data.amount) / maxHistogramValue) * 100}%`,
                      minHeight: '4px' 
                    }}
                  ></div>
                </div>
              ))}
            </div>
            
            
            <div className="flex justify-between items-center mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Day 1</span>
              <span>Day 15</span>
              <span>Day 30</span>
            </div>
          </div>

        </div>
      </div>

      
      <div className="bg-gradient-to-b from-indigo-50 to-white rounded-2xl p-6 border border-indigo-100 flex flex-col shadow-sm">
        <h3 className="text-lg font-bold text-indigo-900 mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          Smart Insights
        </h3>
        
        <div className="flex-1 space-y-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-indigo-100/50 hover:shadow-md transition-shadow">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Top Category</p>
            <p className="text-slate-700 text-sm font-medium leading-relaxed">
              Your highest expense is <strong className="text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">{expensesByCategory.highest}</strong>. Watch this area to improve savings.
            </p>
          </div>
          
          <div className="bg-white p-5 rounded-xl shadow-sm border border-indigo-100/50 hover:shadow-md transition-shadow">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Burn Rate</p>
            <div className="flex items-end gap-3 mt-1">
              <span className="text-3xl font-extrabold text-slate-900">{burnRate}%</span>
              <span className="text-sm font-medium text-slate-500 mb-1">of income spent</span>
            </div>
            
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className={`h-full rounded-full ${burnRate > 80 ? 'bg-rose-500' : burnRate > 50 ? 'bg-amber-400' : 'bg-emerald-500'}`} style={{ width: `${Math.min(burnRate, 100)}%` }}></div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}