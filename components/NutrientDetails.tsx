
import React, { useState } from 'react';
import { NutrientData } from '../types';

interface Props {
  nutrient: NutrientData;
}

const NutrientDetails: React.FC<Props> = ({ nutrient }) => {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: General Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className={`${nutrient.color} p-4 rounded-2xl text-white shadow-lg`}>
              <i className={`fa-solid ${nutrient.icon} text-3xl`}></i>
            </div>
            <div>
              <h2 className="text-4xl font-black text-slate-900">{nutrient.name}</h2>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">{nutrient.description}</p>
            </div>
          </div>

          <section className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
              <i className="fa-solid fa-star text-yellow-500"></i> Why it Matters
            </h3>
            <p className="text-slate-600 leading-relaxed">{nutrient.importance}</p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <h3 className="text-lg font-bold text-emerald-800 mb-3">The Benefits</h3>
              <ul className="space-y-2">
                {nutrient.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-emerald-700 font-medium">
                    <i className="fa-solid fa-circle-check mt-1"></i> {benefit}
                  </li>
                ))}
              </ul>
            </section>
            <section className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
              <h3 className="text-lg font-bold text-rose-800 mb-3">The Cons (Overuse)</h3>
              <p className="text-sm text-rose-700 font-medium leading-relaxed">{nutrient.cons}</p>
            </section>
          </div>

          {/* New Image Thumbnails for quick preview */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
             <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
               <i className="fa-solid fa-camera-retro text-indigo-500"></i> Visual Food Guide
             </h3>
             <div className="grid grid-cols-3 gap-3">
               {nutrient.teenCooking.imageUrls.map((img, idx) => (
                 <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-4 transition-all ${activeImage === idx ? 'border-indigo-500 scale-95' : 'border-transparent opacity-70 hover:opacity-100'}`}
                 >
                   <img src={img} className="w-full h-full object-cover" alt="Recipe thumbnail" />
                 </button>
               ))}
             </div>
          </div>
        </div>

        {/* Right Side: Cooking */}
        <div className="space-y-6">
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative h-64 lg:h-96 group">
            <img 
              src={nutrient.teenCooking.imageUrls[activeImage]} 
              alt={nutrient.teenCooking.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <div className="flex justify-between items-end">
                <div>
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-black px-3 py-1 rounded-full w-fit mb-2 uppercase tracking-widest block">Recipe for Teens</span>
                  <h3 className="text-3xl font-black text-white">{nutrient.teenCooking.title}</h3>
                </div>
                <div className="flex gap-1">
                  {nutrient.teenCooking.imageUrls.map((_, idx) => (
                    <div key={idx} className={`w-2 h-2 rounded-full transition-all ${activeImage === idx ? 'bg-white w-4' : 'bg-white/40'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-800">Quick Cook Guide</h3>
              <div className="flex gap-2">
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">15 Mins</span>
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">Beginner Friendly</span>
              </div>
            </div>
            <p className="text-slate-500 mb-6 font-medium italic">{nutrient.teenCooking.description}</p>
            <ol className="space-y-4">
              {nutrient.teenCooking.steps.map((step, idx) => (
                <li key={idx} className="flex gap-4 group">
                  <span className={`${nutrient.color} text-white w-8 h-8 rounded-full flex items-center justify-center font-black flex-shrink-0 shadow-sm transition-transform group-hover:rotate-12`}>
                    {idx + 1}
                  </span>
                  <p className="text-slate-700 font-medium pt-1 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
};

export default NutrientDetails;
