
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <i className="fa-solid fa-apple-whole text-2xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Nutri<span className="text-indigo-600">Teen</span></h1>
          <p className="text-xs text-slate-500 font-medium">Fuel Your Growth & Energy</p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <span className="text-sm font-semibold text-slate-600 hover:text-indigo-600 cursor-pointer transition-colors">Dashboard</span>
        <span className="text-sm font-semibold text-slate-600 hover:text-indigo-600 cursor-pointer transition-colors">My Progress</span>
        <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md">
          Join Community
        </button>
      </nav>
    </header>
  );
};

export default Header;
