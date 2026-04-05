import React from 'react';

export default function Header({ role, setRole }) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Financial Overview</h1>
        <p className="text-slate-500 font-medium mt-1">Track, analyze, and manage your activity.</p>
      </div>
      <div className="flex items-center bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
        <button onClick={() => setRole('viewer')} className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${role === 'viewer' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Viewer</button>
        <button onClick={() => setRole('admin')} className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${role === 'admin' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Admin Mode</button>
      </div>
    </header>
  );
}