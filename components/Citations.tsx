
import React from 'react';
import { CITATIONS } from '../constants.tsx';

const Citations: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 p-10 rounded-[3rem] shadow-2xl">
      <h2 className="text-3xl font-black text-white mb-6">Works Cited</h2>
      <div className="space-y-6">
        {CITATIONS.map((cite) => (
          <div key={cite.id} className="pl-8 -indent-8 border-l-2 border-slate-700 font-serif leading-relaxed italic">
            {cite.author}. "{cite.title}." <span className="not-italic font-bold text-slate-100">{cite.source}</span>, {cite.publisher}, {cite.date}, 
            <a href={cite.url} target="_blank" rel="noopener noreferrer" className="ml-1 text-indigo-400 break-all not-italic underline hover:text-indigo-300 transition-colors">
              {cite.url}
            </a>.
          </div>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 font-medium uppercase tracking-widest">
        Educational Resource Developed for Nutrition Science 2025
      </div>
    </div>
  );
};

export default Citations;
