import React, { useState } from 'react';
import { ViewState, ThemeConfig } from '../types';
import { LayoutDashboard, Timer, MessageSquare, UserCircle, Menu, X } from 'lucide-react';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  theme: ThemeConfig;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView, theme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: ViewState.PROFILE, icon: UserCircle, label: 'Profil' },
    { id: ViewState.COACH, icon: MessageSquare, label: 'AI Koç' },
    { id: ViewState.POMODORO, icon: Timer, label: 'Odak' },
    { id: ViewState.DASHBOARD, icon: LayoutDashboard, label: 'Anasayfa' },
  ];

  const handleNavigate = (view: ViewState) => {
      setView(view);
      setIsOpen(false);
  }

  // Determine button colors based on theme
  const isCrazy = theme.id === 'cilgin';
  const btnClass = isCrazy 
    ? 'bg-yellow-400 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
    : `${theme.colors.accent} text-white shadow-lg shadow-indigo-500/30`;

  return (
    <>
        {/* Backdrop for when menu is open */}
        {isOpen && (
            <div 
                className="fixed inset-0 bg-white/60 backdrop-blur-sm z-40 transition-opacity duration-300"
                onClick={() => setIsOpen(false)}
            />
        )}

        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
            
            {/* Menu Items Stack */}
            <div className={`flex flex-col items-end gap-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    const delay = index * 50; // Stagger effect

                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavigate(item.id)}
                            style={{ transitionDelay: `${isOpen ? delay : 0}ms` }}
                            className={`
                                group flex items-center gap-3 px-4 py-3 rounded-full shadow-lg transition-all duration-300 transform
                                ${isActive 
                                    ? (isCrazy ? 'bg-black text-white' : 'bg-white text-indigo-600 ring-2 ring-indigo-100') 
                                    : 'bg-white text-slate-600 hover:bg-slate-50'
                                }
                            `}
                        >
                            <span className={`text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-white px-2 py-1 rounded-md absolute right-14 shadow-sm border border-slate-100 ${isOpen ? 'block' : 'hidden'}`}>
                                {item.label}
                            </span>
                            <span className="font-bold text-sm">{item.label}</span>
                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                        </button>
                    );
                })}
            </div>

            {/* Main Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-90 pointer-events-auto
                    ${btnClass}
                    ${isOpen ? 'rotate-90' : 'rotate-0'}
                `}
            >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>
    </>
  );
};