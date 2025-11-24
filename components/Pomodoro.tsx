import React, { useState, useEffect, useRef } from 'react';
import { Play, Volume2, VolumeX, CloudRain, Flame, Utensils, Plus, Minus } from 'lucide-react';
import { ThemeConfig } from '../types';
import { SOUND_URLS } from '../constants';

interface PomodoroProps {
  onSessionComplete: (minutes: number) => void;
  currentTheme?: ThemeConfig;
}

export const Pomodoro: React.FC<PomodoroProps> = ({ onSessionComplete, currentTheme }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [initialTime, setInitialTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [activeSound, setActiveSound] = useState<'none' | 'rain' | 'fire' | 'cafe'>('none');
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'exhale' | 'idle'>('idle');
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sound Handler
  useEffect(() => {
    if (activeSound !== 'none' && isActive && mode === 'focus') {
        if (!audioRef.current) {
            audioRef.current = new Audio(SOUND_URLS[activeSound]);
            audioRef.current.loop = true;
        } else if (audioRef.current.src !== SOUND_URLS[activeSound]) {
             audioRef.current.src = SOUND_URLS[activeSound];
        }
        audioRef.current.play().catch(e => console.log("Audio play failed", e));
    } else {
        if (audioRef.current) {
            audioRef.current.pause();
        }
    }
    return () => { if (audioRef.current) audioRef.current.pause(); }
  }, [activeSound, isActive, mode]);

  // Breathing Sync (4s Inhale, 4s Exhale)
  useEffect(() => {
      let interval: any;
      if (isActive) {
          let timer = 0;
          setBreathPhase('inhale');
          interval = setInterval(() => {
              timer = (timer + 1) % 8;
              if (timer === 0) setBreathPhase('inhale');
              if (timer === 4) setBreathPhase('exhale');
          }, 1000);
      } else {
          setBreathPhase('idle');
      }
      return () => clearInterval(interval);
  }, [isActive]);

  // Timer Logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (mode === 'focus') {
        onSessionComplete(initialTime / 60);
        new Audio(SOUND_URLS.alarm).play();
        setMode('break');
        setTimeLeft(5 * 60);
        setInitialTime(5 * 60);
      } else {
        setMode('focus');
        setTimeLeft(25 * 60);
        setInitialTime(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode, onSessionComplete, initialTime]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const adjustTime = (amount: number, e: React.MouseEvent) => {
      e.stopPropagation();
      const newTime = Math.max(60, Math.min(120 * 60, timeLeft + amount * 60));
      setTimeLeft(newTime);
      setInitialTime(newTime);
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const colors = currentTheme?.colors || { text: 'text-slate-800' };

  return (
    <div className="flex flex-col items-center justify-center h-full relative overflow-hidden bg-white/50 backdrop-blur-sm">
      
      {/* Background Ambience */}
      <div className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${isActive ? 'opacity-100' : 'opacity-0'}`}>
         {/* The Breathing Aura */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[80px] animate-breathe-colors mix-blend-multiply"></div>
      </div>

      {/* Main Interactive Core */}
      <div 
        onClick={toggleTimer}
        className={`relative z-20 cursor-pointer transition-transform duration-700 ease-in-out ${isActive ? 'animate-breathe-scale' : 'scale-100 hover:scale-105'}`}
      >
          {/* Outer Ring */}
          <div className={`absolute -inset-4 rounded-full border border-slate-200 opacity-0 transition-opacity duration-500 ${isActive && 'opacity-30'}`}></div>

          {/* The Core Circle */}
          <div className={`w-64 h-64 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-700 relative overflow-hidden group backdrop-blur-md
             ${isActive ? 'bg-white/80' : 'bg-white border-8 border-slate-50'}`}
          >
             {/* Text Content */}
             <div className="relative z-10 flex flex-col items-center">
                 <span className={`text-6xl font-bold font-mono tracking-tighter tabular-nums transition-colors duration-500 ${colors.text}`}>
                    {formatTime(timeLeft)}
                 </span>
                 <span 
                    className={`text-sm font-black tracking-[0.3em] uppercase mt-2 transition-all duration-500 
                    ${breathPhase === 'inhale' ? 'text-cyan-500' : breathPhase === 'exhale' ? 'text-rose-500' : 'text-slate-300'}`}
                 >
                    {isActive ? (breathPhase === 'inhale' ? 'NEFES AL' : 'NEFES VER') : (mode === 'focus' ? 'BAŞLAT' : 'MOLA')}
                 </span>
             </div>

             {/* Play Icon Overlay (Only when paused) */}
             {!isActive && (
                 <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                     <Play size={48} className="text-slate-900 opacity-50" fill="currentColor" />
                 </div>
             )}
          </div>
      </div>

      {/* Controls Container - Fades out completely when active */}
      <div className={`absolute bottom-12 left-0 right-0 flex flex-col items-center gap-6 transition-all duration-1000 ${isActive ? 'opacity-0 translate-y-20 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
          
          {/* Time Adjusters */}
          <div className="flex gap-8">
              <button onClick={(e) => adjustTime(-5, e)} className="w-14 h-14 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm">
                  <Minus size={20} />
              </button>
              <button onClick={(e) => adjustTime(5, e)} className="w-14 h-14 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-green-500 hover:border-green-200 hover:bg-green-50 transition-all shadow-sm">
                  <Plus size={20} />
              </button>
          </div>

          {/* Mode & Sound Selectors */}
          <div className="bg-white/90 backdrop-blur-xl p-2 rounded-2xl border border-slate-200 shadow-xl flex items-center gap-2">
              
              {/* Mode Toggle */}
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                    onClick={(e) => { e.stopPropagation(); setMode('focus'); setTimeLeft(25*60); setInitialTime(25*60); }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'focus' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                >
                    Odak
                </button>
                <button 
                    onClick={(e) => { e.stopPropagation(); setMode('break'); setTimeLeft(5*60); setInitialTime(5*60); }}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'break' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
                >
                    Mola
                </button>
              </div>

              <div className="w-px h-8 bg-slate-200 mx-1"></div>

               {/* Sound Toggle */}
               <div className="relative group">
                    <button className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${activeSound !== 'none' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:bg-slate-50'}`}>
                        {activeSound !== 'none' ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>
                    {/* Tooltip menu */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-xl shadow-xl border border-slate-100 p-1.5 flex flex-col gap-1 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all scale-90 group-hover:scale-100 origin-bottom min-w-[100px]">
                        {[
                            { id: 'none', icon: VolumeX, label: 'Sessiz' },
                            { id: 'rain', icon: CloudRain, label: 'Yağmur' },
                            { id: 'fire', icon: Flame, label: 'Ateş' },
                            { id: 'cafe', icon: Utensils, label: 'Kafe' }
                        ].map((s) => (
                            <button 
                                key={s.id}
                                onClick={(e) => { e.stopPropagation(); setActiveSound(s.id as any); }}
                                className={`p-2 rounded-lg flex items-center gap-2 text-[10px] font-bold hover:bg-slate-50 transition-colors ${activeSound === s.id ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600'}`}
                            >
                                <s.icon size={12} /> {s.label}
                            </button>
                        ))}
                    </div>
                </div>
          </div>
      </div>
    </div>
  );
};