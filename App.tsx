import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Trending from './components/Trending';
import { User, ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);

  // Mock current user
  const currentUser: User = {
    id: 'current-user',
    name: 'Camarada Usuario',
    handle: '@camarada',
    avatar: 'https://picsum.photos/seed/me/100/100',
    isVerified: true
  };

  return (
    <div className="flex justify-center min-h-screen bg-black text-white">
      <div className="flex w-full max-w-[1280px]">
        {/* Left Sidebar */}
        <header className="flex-shrink-0">
          <Sidebar currentView={view} setView={setView} />
        </header>

        {/* Main Content Area */}
        <main className="flex-grow flex justify-center lg:justify-start">
           {view === ViewState.HOME && <Feed currentUser={currentUser} />}
           {view === ViewState.EXPLORE && (
             <div className="flex-1 max-w-[600px] border-x border-rufian-border p-8">
               <h1 className="text-3xl font-bold mb-4">Explorar</h1>
               <p className="text-rufian-dim">Aquí verías tendencias globales contra la hegemonía cultural si esto fuera real.</p>
             </div>
           )}
           {view === ViewState.NOTIFICATIONS && (
             <div className="flex-1 max-w-[600px] border-x border-rufian-border p-8">
               <h1 className="text-3xl font-bold mb-4">Notificaciones</h1>
               <p className="text-rufian-dim">No tienes notificaciones. La revolución no será televisada, ni notificada.</p>
             </div>
           )}
        </main>

        {/* Right Sidebar */}
        <div className="hidden lg:flex flex-col w-[350px] ml-6 h-screen sticky top-0">
          <Trending />
        </div>
      </div>
    </div>
  );
};

export default App;