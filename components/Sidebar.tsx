import React from 'react';
import { Home, Hash, Bell, Mail, User, MoreHorizontal, Feather } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { icon: Home, label: 'Inicio', view: ViewState.HOME },
    { icon: Hash, label: 'Explorar', view: ViewState.EXPLORE },
    { icon: Bell, label: 'Notificaciones', view: ViewState.NOTIFICATIONS },
    { icon: Mail, label: 'Mensajes', view: null }, // Placeholder
    { icon: User, label: 'Perfil', view: null }, // Placeholder
  ];

  return (
    <div className="hidden sm:flex flex-col justify-between h-full px-2 lg:px-6 w-[80px] lg:w-[275px]">
      <div className="flex flex-col items-center lg:items-start space-y-4 mt-2">
        {/* Logo */}
        <div className="p-3 hover:bg-rufian-surface rounded-full cursor-pointer transition w-fit">
            {/* The Red Star of Rufian */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="#e11d48" 
              className="w-8 h-8"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 w-full">
          {navItems.map((item) => (
            <div
              key={item.label}
              onClick={() => item.view && setView(item.view)}
              className={`flex items-center space-x-4 p-3 rounded-full cursor-pointer hover:bg-rufian-surface transition group ${currentView === item.view ? 'font-bold' : ''}`}
            >
              <item.icon className={`w-7 h-7 ${currentView === item.view ? 'text-rufian-text' : 'text-rufian-text'}`} />
              <span className="hidden lg:block text-xl group-hover:text-rufian-accent transition-colors">
                {item.label}
              </span>
            </div>
          ))}
          <div className="flex items-center space-x-4 p-3 rounded-full cursor-pointer hover:bg-rufian-surface transition group">
             <MoreHorizontal className="w-7 h-7" />
             <span className="hidden lg:block text-xl">Más</span>
          </div>
        </nav>

        {/* Post Button */}
        <button className="bg-rufian-accent hover:bg-rufian-accentHover text-white rounded-full p-4 lg:py-3 lg:px-8 shadow-lg transition w-full mt-4 flex justify-center items-center">
          <Feather className="w-6 h-6 lg:hidden" />
          <span className="hidden lg:block font-bold text-lg">Rufar</span>
        </button>
      </div>

      {/* User Profile Snippet */}
      <div className="mb-4 flex items-center space-x-3 p-3 rounded-full hover:bg-rufian-surface cursor-pointer w-full transition">
        <img 
          src="https://picsum.photos/seed/currentUser/100/100" 
          alt="User" 
          className="w-10 h-10 rounded-full"
        />
        <div className="hidden lg:block">
          <p className="font-bold text-sm">Camarada Usuario</p>
          <p className="text-rufian-dim text-sm">@camarada</p>
        </div>
        <MoreHorizontal className="hidden lg:block ml-auto w-4 h-4 text-rufian-dim" />
      </div>
    </div>
  );
};

export default Sidebar;