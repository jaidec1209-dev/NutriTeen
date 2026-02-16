
import React from 'react';

const HealthyPlate: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-lg text-center">
      <h2 className="text-3xl font-black text-slate-900 mb-2">The Healthy Plate</h2>
      <p className="text-slate-500 mb-10 max-w-lg mx-auto font-medium">Visualize your perfect meal. This balance ensures you get all 6 nutrients in every sitting!</p>
      
      <div className="relative w-80 h-80 mx-auto md:w-[450px] md:h-[450px]">
        {/* The Plate Base */}
        <div className="absolute inset-0 bg-slate-100 rounded-full shadow-inner border-[12px] border-white ring-4 ring-slate-100/50"></div>
        
        {/* Vegetables & Fruits Section (Half the plate) */}
        <div className="absolute top-0 left-0 w-full h-full rounded-full clip-path-half flex items-center justify-center group cursor-pointer transition-transform hover:scale-[1.02]">
          <div className="absolute inset-0 bg-green-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 0 0, 0 100%, 100% 100%, 50% 50%)', transform: 'rotate(45deg)' }}></div>
          <div className="relative z-10 flex flex-col items-center text-white">
            <i className="fa-solid fa-leaf text-4xl mb-2"></i>
            <span className="font-black text-lg">Veg & Fruit</span>
            <span className="text-[10px] font-bold opacity-80">50% OF PLATE</span>
          </div>
        </div>

        {/* Grains Section (Quarter) */}
        <div className="absolute top-0 left-0 w-full h-full group cursor-pointer transition-transform hover:scale-[1.02]">
          <div className="absolute inset-0 bg-orange-400 rounded-full" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 50% 50%)', transform: 'rotate(-45deg)' }}></div>
          <div className="absolute top-1/4 right-[15%] flex flex-col items-center text-white">
            <i className="fa-solid fa-wheat-awn text-3xl mb-1"></i>
            <span className="font-black text-md">Whole Grains</span>
            <span className="text-[10px] font-bold opacity-80">25%</span>
          </div>
        </div>

        {/* Protein Section (Quarter) */}
        <div className="absolute top-0 left-0 w-full h-full group cursor-pointer transition-transform hover:scale-[1.02]">
          <div className="absolute inset-0 bg-red-500 rounded-full" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 50% 50%)', transform: 'rotate(45deg)' }}></div>
          <div className="absolute bottom-1/4 right-[15%] flex flex-col items-center text-white">
            <i className="fa-solid fa-egg text-3xl mb-1"></i>
            <span className="font-black text-md">Healthy Protein</span>
            <span className="text-[10px] font-bold opacity-80">25%</span>
          </div>
        </div>

        {/* Water / Dairy Side Circle */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full border-4 border-white shadow-lg flex flex-col items-center justify-center text-white group cursor-pointer transition-transform hover:scale-110">
          <i className="fa-solid fa-droplet text-2xl"></i>
          <span className="text-[10px] font-black">WATER</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
        <div className="bg-slate-50 p-5 rounded-2xl">
          <h4 className="font-black text-slate-800 mb-1">1. Fill half with color</h4>
          <p className="text-xs text-slate-600 font-medium">The more colorful the veggies and fruits, the more vitamins and minerals you get!</p>
        </div>
        <div className="bg-slate-50 p-5 rounded-2xl">
          <h4 className="font-black text-slate-800 mb-1">2. Keep grains whole</h4>
          <p className="text-xs text-slate-600 font-medium">Choose brown rice or whole-wheat pasta for long-lasting energy without the crash.</p>
        </div>
        <div className="bg-slate-50 p-5 rounded-2xl">
          <h4 className="font-black text-slate-800 mb-1">3. Pick lean protein</h4>
          <p className="text-xs text-slate-600 font-medium">Fish, beans, and poultry build muscle better than high-fat processed meats.</p>
        </div>
      </div>
    </div>
  );
};

export default HealthyPlate;
