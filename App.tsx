
import React, { useState } from 'react';
import Header from './components/Header';
import NutrientDetails from './components/NutrientDetails';
import HealthyPlate from './components/HealthyPlate';
import Citations from './components/Citations';
import { NUTRIENTS } from './constants.tsx';
import { NutrientId } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'nutrients' | 'plate' | 'citations'>('nutrients');
  const [selectedNutrientId, setSelectedNutrientId] = useState<NutrientId>('carbs');

  const selectedNutrient = NUTRIENTS.find(n => n.id === selectedNutrientId) || NUTRIENTS[0];

  return (
    <div className="min-h-screen bg-[#fcfdfe] text-slate-900 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 space-y-12">
        {/* Hero / Introduction */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-2">
            The Essentials of Nutrition
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">
            Unlock the Science of <span className="text-indigo-600">Your Body.</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
            As a teenager, your body is growing faster than ever. Understanding these 6 nutrients is the cheat code to higher energy, better mood, and better focus.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 sticky top-24 z-40 py-4 pointer-events-none">
          <div className="bg-white/70 backdrop-blur-xl p-2 rounded-full border border-slate-200/50 shadow-xl pointer-events-auto flex items-center">
            <button 
              onClick={() => setActiveTab('nutrients')}
              className={`px-6 py-2.5 rounded-full text-sm font-black transition-all ${activeTab === 'nutrients' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              The 6 Nutrients
            </button>
            <button 
              onClick={() => setActiveTab('plate')}
              className={`px-6 py-2.5 rounded-full text-sm font-black transition-all ${activeTab === 'plate' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              The Healthy Plate
            </button>
            <button 
              onClick={() => setActiveTab('citations')}
              className={`px-6 py-2.5 rounded-full text-sm font-black transition-all ${activeTab === 'citations' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Citations
            </button>
          </div>
        </div>

        {/* Conditional Content Rendering */}
        <div className="min-h-[600px]">
          {activeTab === 'nutrients' && (
            <div className="space-y-10">
              {/* Nutrient Selector Sidebar/Header */}
              <div className="flex flex-wrap justify-center gap-4">
                {NUTRIENTS.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => setSelectedNutrientId(n.id)}
                    className={`flex flex-col items-center gap-2 px-6 py-4 rounded-[2rem] transition-all border-2 ${
                      selectedNutrientId === n.id 
                        ? 'bg-white border-indigo-600 shadow-xl scale-105 -translate-y-1' 
                        : 'bg-slate-50 border-transparent hover:bg-white hover:border-slate-200'
                    }`}
                  >
                    <div className={`${n.color} w-10 h-10 rounded-full flex items-center justify-center text-white text-lg shadow-sm`}>
                      <i className={`fa-solid ${n.icon}`}></i>
                    </div>
                    <span className={`text-xs font-black uppercase tracking-widest ${selectedNutrientId === n.id ? 'text-indigo-600' : 'text-slate-500'}`}>
                      {n.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Detail View */}
              <NutrientDetails nutrient={selectedNutrient} />
            </div>
          )}

          {activeTab === 'plate' && <HealthyPlate />}
          {activeTab === 'citations' && <Citations />}
        </div>
      </main>

      <footer className="bg-white border-t mt-20 py-10">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <i className="fa-solid fa-apple-whole"></i>
            </div>
            <span className="text-xl font-black text-slate-900">NutriTeen</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-slate-400">
            <span className="hover:text-indigo-600 cursor-pointer">Education First</span>
            <span className="hover:text-indigo-600 cursor-pointer">Health Guide</span>
            <span className="hover:text-indigo-600 cursor-pointer">Privacy</span>
          </div>
          <p className="text-xs font-bold text-slate-400">© 2025 NutriTeen Project. Stay Vibrant.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
