import React from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import { Trend } from '../types';

const Trending: React.FC = () => {
  const trends: Trend[] = [
    { category: 'Política · Tendencia', title: '#ImpuestoALosRicos', postsCount: '152 mil' },
    { category: 'Economía · Tendencia', title: 'Expropiación', postsCount: '89 mil' },
    { category: 'Música · Tendencia', title: 'Rage Against The Machine', postsCount: '45 mil' },
    { category: 'Medio Ambiente', title: '#NoAlJetPrivado', postsCount: '32 mil' },
    { category: 'Derechos Laborales', title: 'Sindicato', postsCount: '21 mil' },
  ];

  return (
    <div className="hidden lg:block w-[350px] px-4 py-2 h-full overflow-y-auto">
      {/* Search Bar */}
      <div className="sticky top-0 bg-rufian-base py-2 z-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-rufian-dim group-focus-within:text-rufian-accent" />
          </div>
          <input
            type="text"
            placeholder="Buscar en Rufian"
            className="w-full bg-[#202327] border-none rounded-full py-3 pl-12 pr-4 text-rufian-text placeholder-rufian-dim focus:ring-1 focus:ring-rufian-accent focus:bg-black transition-all outline-none"
          />
        </div>
      </div>

      {/* Trends Container */}
      <div className="mt-4 bg-[#16181c] rounded-2xl pt-3 pb-2">
        <h2 className="px-4 pb-2 text-xl font-extrabold">Qué está pasando</h2>
        
        {trends.map((trend, idx) => (
          <div key={idx} className="px-4 py-3 hover:bg-[#1d1f23] cursor-pointer transition relative">
            <div className="flex justify-between text-xs text-rufian-dim">
              <span>{trend.category}</span>
              <MoreHorizontal className="w-4 h-4 hover:text-rufian-accent" />
            </div>
            <p className="font-bold text-md mt-0.5">{trend.title}</p>
            <p className="text-xs text-rufian-dim mt-1">{trend.postsCount} posts</p>
          </div>
        ))}
        
        <div className="px-4 py-3 text-rufian-accent cursor-pointer hover:bg-[#1d1f23] rounded-b-2xl text-sm">
          Mostrar más
        </div>
      </div>

      {/* Suggested Users */}
      <div className="mt-4 bg-[#16181c] rounded-2xl pt-3 pb-2">
        <h2 className="px-4 pb-2 text-xl font-extrabold">A quién seguir</h2>
        {[1, 2, 3].map((i) => (
          <div key={i} className="px-4 py-3 hover:bg-[#1d1f23] cursor-pointer transition flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src={`https://picsum.photos/seed/suggested${i}/100/100`} className="w-10 h-10 rounded-full" alt="profile"/>
              <div>
                 <div className="font-bold text-sm flex items-center gap-1">
                   {i === 1 ? 'Sindicato Global' : i === 2 ? 'Eco Warriors' : 'Teoría Crítica'}
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#e11d48" className="w-4 h-4"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                 </div>
                 <div className="text-rufian-dim text-sm">@{i === 1 ? 'unionglobal' : i === 2 ? 'ecowar' : 'critical_theory'}</div>
              </div>
            </div>
            <button className="bg-rufian-text text-black px-4 py-1.5 rounded-full font-bold text-sm hover:opacity-90">
              Seguir
            </button>
          </div>
        ))}
      </div>
       <div className="mt-4 px-4 text-xs text-rufian-dim leading-5">
         <p>Condiciones de Servicio Política de Privacidad Política de Cookies Accesibilidad Información de anuncios © 2024 RUFIAN Corp.</p>
       </div>
    </div>
  );
};

export default Trending;