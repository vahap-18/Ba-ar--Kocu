
import React, { useState, useEffect } from 'react';
import { EXAMS, THEMES, MOTIVATION_QUOTES, DAILY_CHALLENGES } from '../constants';
import { UserStats, TodoItem, ExamConfig, ThemeConfig, Quote, ViewState } from '../types';
import { Clock, ChevronDown, Palette, Flame, Zap, Quote as QuoteIcon, RefreshCw, Calendar, Sprout, Droplets, Plus, PenLine, Smile, Frown, Meh, Activity, Battery, Trophy, CheckCircle2, Circle, Hourglass, Play, BookOpen, Calculator, Globe, Beaker } from 'lucide-react';
import { Goals } from './Goals';
import { Flashcards } from './Flashcards';

interface DashboardProps {
  stats: UserStats;
  todos: TodoItem[];
  setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
  onTaskComplete: () => void;
  currentExam: ExamConfig;
  setExam: (exam: ExamConfig) => void;
  currentTheme: ThemeConfig;
  setTheme: (theme: ThemeConfig) => void;
}

// --- HELPER COMPONENTS ---

const LevelAvatar: React.FC<{ level: number, theme: ThemeConfig }> = ({ level, theme }) => {
    const getEmoji = () => {
        if (level < 3) return "🌱";
        if (level < 5) return "🌿";
        if (level < 8) return "🌳";
        if (level < 15) return "🦁";
        return "🐉";
    }
    
    return (
        <div className={`w-14 h-14 flex items-center justify-center text-3xl animate-float ${theme.colors.secondary} ${theme.radius} ${theme.borderStyle} ${theme.colors.border}`}>
            {getEmoji()}
        </div>
    )
}

const ClockWidget: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    const [date, setDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setDate(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const dayName = date.toLocaleDateString('tr-TR', { weekday: 'long' });
    const fullDate = date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });

    return (
        <div className={`p-4 flex flex-col justify-between h-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="flex items-center gap-2 opacity-70">
                <Calendar size={14} className={theme.colors.text} />
                <span className={`text-[10px] font-bold uppercase tracking-wider ${theme.colors.text}`}>{dayName}</span>
            </div>
            <div className={`text-3xl font-black tracking-tight ${theme.colors.text}`}>
                {hours}:{minutes}<span className="text-sm opacity-50 font-medium">:{seconds}</span>
            </div>
            <div className={`text-xs font-medium opacity-60 ${theme.colors.text}`}>{fullDate}</div>
        </div>
    )
}

const MiniGardenWidget: React.FC<{stats: UserStats, theme: ThemeConfig}> = ({ stats, theme }) => {
    const getStageEmoji = () => {
        if (stats.studyMinutes < 100) return "🌱";
        if (stats.studyMinutes < 500) return "🌷";
        if (stats.studyMinutes < 1000) return "🌳";
        return "🏡";
    };

    return (
        <div className={`p-4 flex flex-col items-center justify-center h-full relative overflow-hidden ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="absolute inset-0 bg-green-500/5"></div>
            <Sprout size={16} className={`absolute top-4 left-4 ${theme.colors.text} opacity-50`} />
            <div className="text-5xl animate-bounce drop-shadow-md" style={{ animationDuration: '3s' }}>
                {getStageEmoji()}
            </div>
            <div className={`text-[10px] font-bold mt-2 opacity-70 ${theme.colors.text}`}>Bahçen</div>
        </div>
    )
}

const WaterTracker: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    // Persistence Logic: Reset daily
    const [glasses, setGlasses] = useState(0);
    const max = 8;

    useEffect(() => {
        const savedData = localStorage.getItem('sc_water');
        if (savedData) {
            const parsed = JSON.parse(savedData);
            const today = new Date().toDateString();
            if (parsed.date === today) {
                setGlasses(parsed.count);
            } else {
                setGlasses(0); // Reset if new day
            }
        }
    }, []);

    const updateGlasses = (count: number) => {
        setGlasses(count);
        localStorage.setItem('sc_water', JSON.stringify({
            date: new Date().toDateString(),
            count: count
        }));
    };
    
    return (
        <div className={`p-4 flex flex-col h-full relative overflow-hidden ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
             <div className="flex items-center gap-2 mb-2">
                 <Droplets size={14} className="text-blue-500" />
                 <span className={`text-xs font-bold ${theme.colors.text}`}>Su Takibi</span>
             </div>
             <div className="flex-1 flex items-center justify-between gap-1 flex-wrap content-center">
                 {[...Array(max)].map((_, i) => (
                     <button 
                        key={i} 
                        onClick={() => updateGlasses(i < glasses ? i : i + 1)}
                        className={`w-6 h-8 rounded-sm border-2 border-blue-200 transition-all duration-300 relative overflow-hidden hover:scale-110 ${i < glasses ? 'bg-blue-400 border-blue-400' : 'bg-transparent'}`}
                     >
                         <div className="absolute bottom-0 left-0 right-0 bg-white opacity-20 h-1/3 w-full"></div>
                     </button>
                 ))}
             </div>
             <div className={`text-[10px] font-bold text-center mt-1 ${theme.colors.subtext}`}>{glasses} / {max} Bardak</div>
        </div>
    )
}

const QuickNote: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    const [note, setNote] = useState('');

    useEffect(() => {
        const saved = localStorage.getItem('sc_quicknote');
        if (saved) setNote(saved);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setNote(val);
        localStorage.setItem('sc_quicknote', val);
    }

    return (
        <div className={`p-4 flex flex-col h-full relative group ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="flex items-center gap-2 mb-2 opacity-60">
                <PenLine size={14} className={theme.colors.text} />
                <span className={`text-xs font-bold ${theme.colors.text}`}>Hızlı Not</span>
            </div>
            <textarea 
                className={`w-full h-full bg-transparent resize-none text-xs font-medium outline-none ${theme.colors.text} placeholder-opacity-40`}
                placeholder="Aklına geleni yaz..."
                value={note}
                onChange={handleChange}
            />
        </div>
    )
}

const DailyChallengeWidget: React.FC<{theme: ThemeConfig, userTodos: TodoItem[], setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>, onComplete: () => void}> = ({ theme, userTodos, setTodos, onComplete }) => {
    const [randomChallenge, setRandomChallenge] = useState<string>("");
    const [randomCompleted, setRandomCompleted] = useState(false);

    // Filter user's daily tasks
    const dailyTasks = userTodos.filter(t => t.period === 'daily');
    const hasUserTasks = dailyTasks.length > 0;

    useEffect(() => {
        if (!hasUserTasks) {
            // Load or set random challenge only if no user tasks
            const savedDate = localStorage.getItem('sc_challenge_date');
            const today = new Date().toDateString();
            
            if (savedDate !== today) {
                const random = Math.floor(Math.random() * DAILY_CHALLENGES.length);
                setRandomChallenge(DAILY_CHALLENGES[random]);
                setRandomCompleted(false);
                localStorage.setItem('sc_challenge_date', today);
                localStorage.setItem('sc_challenge_text', DAILY_CHALLENGES[random]);
                localStorage.setItem('sc_challenge_status', 'false');
            } else {
                setRandomChallenge(localStorage.getItem('sc_challenge_text') || DAILY_CHALLENGES[0]);
                setRandomCompleted(localStorage.getItem('sc_challenge_status') === 'true');
            }
        }
    }, [hasUserTasks]);

    const toggleRandomComplete = () => {
        const newState = !randomCompleted;
        setRandomCompleted(newState);
        localStorage.setItem('sc_challenge_status', String(newState));
        if(newState) onComplete();
    }

    const toggleUserTask = (id: string) => {
        setTodos(prev => prev.map(t => {
            if(t.id === id) {
                if(!t.completed) onComplete();
                return { ...t, completed: !t.completed };
            }
            return t;
        }));
    }

    return (
        <div className={`p-4 flex flex-col h-full relative overflow-hidden ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="flex items-center justify-between mb-3 shrink-0">
                 <div className="flex items-center gap-2">
                    <Trophy size={14} className="text-yellow-500" />
                    <span className={`text-xs font-bold ${theme.colors.text}`}>
                        {hasUserTasks ? `Günün Görevleri (${dailyTasks.filter(t => t.completed).length}/${dailyTasks.length})` : 'Günün Meydan Okuması'}
                    </span>
                 </div>
            </div>
            
            <div className="flex-1 overflow-y-auto no-scrollbar space-y-2">
                {hasUserTasks ? (
                    // List all user tasks
                    dailyTasks.map(task => (
                        <div 
                            key={task.id} 
                            onClick={() => toggleUserTask(task.id)}
                            className={`flex items-start gap-2 cursor-pointer group p-1.5 rounded-lg hover:bg-black/5 transition-colors`}
                        >
                            <div className={`${task.completed ? 'text-green-500' : 'text-slate-300'} transition-colors mt-0.5`}>
                                {task.completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                            </div>
                            <span className={`text-xs font-bold leading-tight transition-all ${task.completed ? 'line-through opacity-50' : theme.colors.text}`}>
                                {task.text}
                            </span>
                        </div>
                    ))
                ) : (
                    // Show Single Random Challenge
                    <div onClick={toggleRandomComplete} className="cursor-pointer h-full flex flex-col justify-center">
                         <p className={`text-sm font-bold leading-tight ${randomCompleted ? 'line-through opacity-50' : theme.colors.text}`}>
                            {randomChallenge}
                        </p>
                        {randomCompleted && (
                            <div className="mt-2 text-[10px] font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full self-start">
                                Tamamlandı! 🎉
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

const EnergyWidget: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    const [level, setLevel] = useState(3);

    return (
        <div className={`p-4 flex flex-col h-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
             <div className="flex items-center gap-2 mb-3">
                <Battery size={14} className="text-emerald-500" />
                <span className={`text-xs font-bold ${theme.colors.text}`}>Enerji Durumu</span>
             </div>
             <div className="flex items-center justify-between gap-1 h-full">
                 {[1, 2, 3, 4, 5].map(i => (
                     <button 
                        key={i}
                        onClick={() => setLevel(i)}
                        className={`h-full flex-1 rounded-sm transition-all ${i <= level ? 'bg-emerald-400' : 'bg-slate-100'} hover:opacity-80`}
                     ></button>
                 ))}
             </div>
             <div className={`text-[10px] text-right mt-1 font-bold ${theme.colors.subtext}`}>%{level * 20}</div>
        </div>
    )
}


const MoodWidget: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    const [mood, setMood] = useState<string | null>(null);
    
    useEffect(() => {
        const saved = localStorage.getItem('sc_mood');
        if (saved) {
             const parsed = JSON.parse(saved);
             if (parsed.date === new Date().toDateString()) setMood(parsed.mood);
        }
    }, []);

    const handleSelect = (m: string) => {
        setMood(m);
        localStorage.setItem('sc_mood', JSON.stringify({ date: new Date().toDateString(), mood: m }));
    }

    const moods = ['😭', '😕', '😐', '🙂', '🤩'];

    return (
        <div className={`p-4 flex flex-col h-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="flex items-center gap-2 mb-3">
                <Smile size={14} className="text-yellow-500" />
                <span className={`text-xs font-bold ${theme.colors.text}`}>Modun Nasıl?</span>
            </div>
            <div className="flex justify-between items-center flex-1">
                {moods.map((m, i) => (
                    <button 
                        key={i}
                        onClick={() => handleSelect(m)}
                        className={`text-2xl transition-all duration-300 hover:scale-125 ${mood === m ? 'scale-125 drop-shadow-md grayscale-0' : 'grayscale opacity-50 hover:grayscale-0 hover:opacity-100'}`}
                    >
                        {m}
                    </button>
                ))}
            </div>
        </div>
    )
}

const WeeklyActivityWidget: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    // Mock data for visual purpose
    const data = [30, 60, 45, 90, 20, 80, 50]; 
    const max = Math.max(...data);

    return (
        <div className={`p-4 flex flex-col h-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <div className="flex items-center gap-2 mb-3">
                <Activity size={14} className="text-indigo-500" />
                <span className={`text-xs font-bold ${theme.colors.text}`}>Haftalık Efor</span>
            </div>
            <div className="flex items-end justify-between flex-1 gap-1 h-full pt-2">
                {data.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 flex-1 h-full justify-end group">
                        <div 
                            className={`w-full rounded-t-sm transition-all duration-500 group-hover:opacity-80 ${theme.colors.accent}`} 
                            style={{ height: `${(val / max) * 100}%`, minHeight: '10%' }}
                        ></div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// --- NEW WIDGETS ---

const WeeksLeftWidget: React.FC<{theme: ThemeConfig, examDate: Date}> = ({ theme, examDate }) => {
    const today = new Date();
    const diffTime = Math.abs(examDate.getTime() - today.getTime());
    const diffWeeks = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 7));
    const totalWeeks = 52; // Assuming a year cycle
    const percentage = Math.min(100, Math.max(0, ((totalWeeks - diffWeeks) / totalWeeks) * 100));

    return (
        <div className={`p-4 flex flex-col h-full relative overflow-hidden ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
             <div className="flex items-center gap-2 mb-2 z-10">
                 <Hourglass size={14} className="text-purple-500" />
                 <span className={`text-xs font-bold ${theme.colors.text}`}>Kalan Hafta</span>
             </div>
             <div className="flex-1 flex items-center justify-center relative z-10">
                 <div className="text-center">
                     <span className={`text-3xl font-black ${theme.colors.text}`}>{diffWeeks}</span>
                     <p className={`text-[9px] uppercase font-bold ${theme.colors.subtext}`}>Hafta Kaldı</p>
                 </div>
             </div>
             {/* Progress Circle BG */}
             <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="10" className={theme.colors.text} />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-purple-500" strokeDasharray={`${percentage * 2.5} 250`} transform="rotate(-90 50 50)" />
             </svg>
        </div>
    )
}

const WeekProgressWidget: React.FC<{theme: ThemeConfig}> = ({ theme }) => {
    const today = new Date().getDay(); // 0 is Sunday
    const adjustedDay = today === 0 ? 7 : today;
    const progress = (adjustedDay / 7) * 100;

    return (
         <div className={`p-4 flex flex-col h-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
             <div className="flex items-center gap-2 mb-3">
                 <Calendar size={14} className="text-blue-500" />
                 <span className={`text-xs font-bold ${theme.colors.text}`}>Hafta İlerlemesi</span>
             </div>
             <div className="flex-1 flex flex-col justify-center">
                 <div className="flex justify-between text-[9px] font-bold opacity-50 mb-1">
                     <span>Pzt</span>
                     <span>Paz</span>
                 </div>
                 <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500 rounded-full" style={{ width: `${progress}%` }}></div>
                 </div>
                 <div className="text-right text-[9px] font-bold mt-1 text-blue-500">%{Math.round(progress)} Bitti</div>
             </div>
         </div>
    )
}

// --- MAIN DASHBOARD ---

export const Dashboard: React.FC<DashboardProps> = ({ 
    stats, todos, setTodos, onTaskComplete, currentExam, setExam, currentTheme, setTheme 
}) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });
  const [isExamMenuOpen, setIsExamMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [quote, setQuote] = useState<Quote>(MOTIVATION_QUOTES[0]);

  useEffect(() => {
    const calculateTime = () => {
      const difference = +currentExam.date - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      }
    };
    calculateTime();
    const timer = setInterval(calculateTime, 60000);
    return () => clearInterval(timer);
  }, [currentExam]);

  const refreshQuote = () => {
      const random = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
      setQuote(MOTIVATION_QUOTES[random]);
  }

  // Common wrapper class construction based on theme props
  const themeCard = `${currentTheme.colors.card} ${currentTheme.colors.border} ${currentTheme.radius} ${currentTheme.borderStyle} ${currentTheme.shadow}`;

  return (
    <div className={`space-y-6 ${currentTheme.font}`}>
      {/* Header with Selectors */}
      <header className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <LevelAvatar level={stats.level} theme={currentTheme} />
                <div>
                    <h2 className={`text-lg font-bold ${currentTheme.colors.text}`}>Merhaba, Şampiyon! 👋</h2>
                    <div className="relative">
                        <button 
                            onClick={() => setIsExamMenuOpen(!isExamMenuOpen)}
                            className={`flex items-center gap-1 text-sm font-bold opacity-70 hover:opacity-100 transition-opacity ${currentTheme.colors.text}`}
                        >
                            {currentExam.icon} {currentExam.name} Hedefi <ChevronDown size={14} />
                        </button>
                        {isExamMenuOpen && (
                            <div className={`absolute top-full left-0 mt-2 w-48 z-50 p-2 animate-in fade-in zoom-in-95 duration-200 ${themeCard}`}>
                                {Object.values(EXAMS).map(exam => (
                                    <button
                                        key={exam.id}
                                        onClick={() => { setExam(exam); setIsExamMenuOpen(false); }}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-black/5 flex items-center gap-2 ${currentTheme.colors.text}`}
                                    >
                                        <span>{exam.icon}</span> {exam.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {/* Stats Pills */}
                <div className={`hidden sm:flex px-3 py-1.5 items-center gap-2 ${themeCard} !shadow-sm`}>
                    <Flame className="w-4 h-4 text-orange-500" fill="currentColor" />
                    <span className={`text-xs font-bold ${currentTheme.colors.text}`}>{stats.streak}</span>
                </div>
                
                {/* Theme Toggle */}
                <div className="relative">
                     <button 
                        onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                        className={`p-2.5 transition-transform active:scale-95 ${themeCard}`}
                     >
                        <Palette size={18} />
                     </button>
                     {isThemeMenuOpen && (
                        <div className={`absolute top-full right-0 mt-2 w-48 z-50 p-2 max-h-64 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 ${themeCard}`}>
                            <p className={`text-xs font-bold px-2 py-1 opacity-50 ${currentTheme.colors.text}`}>TEMA SEÇ</p>
                            {Object.values(THEMES).map(theme => (
                                <button
                                    key={theme.id}
                                    onClick={() => { setTheme(theme); setIsThemeMenuOpen(false); }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold mb-1 flex items-center gap-2 hover:opacity-80 transition-opacity ${currentTheme.colors.text}`}
                                    style={{
                                        backgroundColor: theme.colors.bg.includes('slate-9') || theme.colors.bg.includes('black') ? '#1e293b' : theme.colors.bg.includes('yellow') ? '#fef08a' : '#f1f5f9'
                                    }}
                                >
                                    <div className={`w-3 h-3 rounded-full ${theme.colors.accent}`}></div>
                                    {theme.name}
                                </button>
                            ))}
                        </div>
                     )}
                </div>
            </div>
        </div>
      </header>

      {/* Countdown Hero */}
      <div className={`p-6 text-white relative overflow-hidden group transition-all duration-500 ${currentTheme.colors.gradient} ${currentTheme.radius} ${currentTheme.borderStyle} ${currentTheme.id === 'cilgin' ? 'border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]' : 'border-transparent shadow-xl'}`}>
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-700">
          <Clock size={180} />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-between gap-4 text-center">
            
            <div className="flex gap-2 items-end font-mono justify-center w-full">
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 min-w-[60px] flex-1 border border-white/20">
                <span className="text-3xl sm:text-4xl font-bold block">{timeLeft.days}</span>
                <span className="text-[10px] text-white/80 uppercase font-bold">Gün</span>
              </div>
              <div className="text-xl font-bold opacity-50 mb-4">:</div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 min-w-[50px] flex-1 border border-white/20">
                <span className="text-2xl sm:text-3xl font-bold block">{timeLeft.hours}</span>
                <span className="text-[10px] text-white/80 uppercase font-bold">Saat</span>
              </div>
              <div className="text-xl font-bold opacity-50 mb-4">:</div>
              <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 min-w-[50px] flex-1 border border-white/20">
                <span className="text-2xl sm:text-3xl font-bold block">{timeLeft.minutes}</span>
                <span className="text-[10px] text-white/80 uppercase font-bold">Dk</span>
              </div>
            </div>
            
             <p className="text-xs font-medium italic opacity-90 bg-black/10 px-4 py-1.5 rounded-full">
              {currentExam.name} için geri sayım başladı!
            </p>
        </div>
      </div>

      {/* Mini Widgets Grid */}
      <div className="grid grid-cols-2 gap-4 h-32">
          <MiniGardenWidget stats={stats} theme={currentTheme} />
          <ClockWidget theme={currentTheme} />
      </div>

       {/* Interactive Widgets Grid */}
      <div className="grid grid-cols-2 gap-4 h-32">
          <WaterTracker theme={currentTheme} />
          <QuickNote theme={currentTheme} />
      </div>

      {/* NEW WIDGETS GRID: Weeks Left & Week Progress */}
      <div className="grid grid-cols-2 gap-4 h-32">
          <WeeksLeftWidget theme={currentTheme} examDate={currentExam.date} />
          <WeekProgressWidget theme={currentTheme} />
      </div>

      {/* New Widgets Grid (Challenge & Energy) */}
      <div className="grid grid-cols-2 gap-4 h-32">
          <DailyChallengeWidget theme={currentTheme} userTodos={todos} setTodos={setTodos} onComplete={onTaskComplete} />
          <EnergyWidget theme={currentTheme} />
      </div>

      {/* New Widgets Grid (Mood & Activity) */}
      <div className="grid grid-cols-2 gap-4 h-32">
          <MoodWidget theme={currentTheme} />
          <WeeklyActivityWidget theme={currentTheme} />
      </div>

      {/* Motivation Widget */}
      <div className={`p-5 relative overflow-hidden group ${themeCard}`}>
          <button onClick={refreshQuote} className={`absolute top-4 right-4 ${currentTheme.colors.subtext} hover:opacity-100 transition-colors`}>
              <RefreshCw size={14} />
          </button>
          <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${currentTheme.colors.secondary}`}>
                  <QuoteIcon size={18} />
              </div>
              <div>
                  <h3 className={`font-bold text-sm mb-1 ${currentTheme.colors.text}`}>Günün İlhamı</h3>
                  <p className={`text-sm italic mb-2 leading-relaxed ${currentTheme.colors.subtext}`}>"{quote.text}"</p>
                  <p className={`text-xs font-bold opacity-60 ${currentTheme.colors.text}`}>— {quote.author}</p>
              </div>
          </div>
      </div>

      {/* Flashcard Widget */}
      <div className={`p-4 ${themeCard}`}>
          <div className="flex items-center gap-2 mb-4">
              <div className={`p-1.5 rounded-lg ${currentTheme.colors.secondary}`}>
                  <Zap size={16} />
              </div>
              <h3 className={`font-bold ${currentTheme.colors.text}`}>Günün Kartları</h3>
          </div>
          <Flashcards isWidget={true} theme={currentTheme} />
      </div>

    </div>
  );
};
