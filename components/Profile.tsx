
import React, { useState, useMemo } from 'react';
import { UserStats, ThemeConfig, UserProfile, ExamType, ThemeType, TodoItem, Period } from '../types';
import { EXAMS, THEMES } from '../constants';
import { Settings, History, X, Target, ChevronDown, Trophy, Check, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { Goals } from './Goals';

interface ProfileProps {
    stats: UserStats;
    profile: UserProfile;
    updateProfile: (p: Partial<UserProfile>) => void;
    theme?: ThemeConfig;
    results: any[];
    todos: TodoItem[];
    setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
    onTaskComplete: () => void;
}

// Helper to generate last 365 days
const getYearDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        dates.unshift(d.toISOString().split('T')[0]); // YYYY-MM-DD
    }
    return dates;
};

// GitHub-style Heatmap Component (Real Data - 365 Days)
const StudyHeatmap: React.FC<{ theme: ThemeConfig, history: { date: string, minutes: number }[] }> = ({ theme, history }) => {
    
    // Create a map for quick lookup: "2024-01-01" -> minutes
    const historyMap = useMemo(() => {
        const map: Record<string, number> = {};
        history.forEach(h => {
            const dateKey = h.date.split('T')[0];
            map[dateKey] = (map[dateKey] || 0) + h.minutes;
        });
        return map;
    }, [history]);

    const days = useMemo(() => getYearDates(), []);

    const getColor = (minutes: number) => {
        const isDark = theme.colors.bg.includes('black') || theme.colors.bg.includes('slate-9');
        const base = isDark ? 'bg-zinc-800' : 'bg-slate-100';
        
        if (minutes === 0) return base;
        if (minutes < 30) return 'bg-green-200';
        if (minutes < 60) return 'bg-green-400';
        if (minutes < 120) return 'bg-green-600';
        return 'bg-green-800';
    };

    return (
        <div className={`p-5 w-full ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
             <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className={theme.colors.text} />
                <h3 className={`text-sm font-bold ${theme.colors.text}`}>Yıllık Aktivite (Son 365 Gün)</h3>
             </div>
             
             {/* Full width calendar grid (7 rows - GitHub Style - 365 Items) */}
             {/* UPDATED: Removed overflow-x-auto, added fixed heights and w-full to fill card */}
             <div className="w-full h-32 sm:h-40">
                 <div className="grid grid-rows-7 grid-flow-col gap-[2px] w-full h-full">
                     {days.map((dateStr, i) => {
                         const minutes = historyMap[dateStr] || 0;
                         return (
                             <div 
                                key={dateStr} 
                                className={`w-full h-full rounded-[1px] ${getColor(minutes)} transition-all hover:scale-150 hover:z-10 cursor-pointer relative group`}
                                title={`${dateStr}: ${minutes} dk`}
                             ></div>
                         )
                     })}
                 </div>
             </div>
             
             <div className="flex items-center justify-between mt-4">
                 <span className="text-[9px] font-bold opacity-40 uppercase">365 Gün</span>
                 <div className="flex items-center gap-2 text-[9px] text-slate-400 font-bold uppercase">
                    <span>Az</span>
                    <div className="flex gap-1">
                        <div className={`w-2 h-2 rounded-sm ${theme.colors.bg.includes('black') ? 'bg-zinc-800' : 'bg-slate-100'}`}></div>
                        <div className="w-2 h-2 rounded-sm bg-green-200"></div>
                        <div className="w-2 h-2 rounded-sm bg-green-400"></div>
                        <div className="w-2 h-2 rounded-sm bg-green-600"></div>
                        <div className="w-2 h-2 rounded-sm bg-green-800"></div>
                    </div>
                    <span>Çok</span>
                 </div>
             </div>
        </div>
    )
}

const GoalAccordion: React.FC<{
    title: string;
    period: Period;
    todos: TodoItem[];
    setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
    onComplete: () => void;
    theme: ThemeConfig;
    defaultOpen?: boolean;
}> = ({ title, period, todos, setTodos, onComplete, theme, defaultOpen = false }) => {
    const periodTodos = todos.filter(t => t.period === period);
    const count = periodTodos.length;
    const [isOpen, setIsOpen] = useState(defaultOpen || count > 0);

    return (
        <div className={`overflow-hidden transition-all duration-300 ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between p-4 ${theme.colors.bg === 'bg-black' ? 'hover:bg-zinc-800' : 'hover:bg-black/5'} transition-colors`}
            >
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${theme.colors.secondary}`}>
                        {period === 'daily' ? <Target size={16} /> : <Calendar size={16} />}
                    </div>
                    <div className="text-left">
                        <h4 className={`text-sm font-bold ${theme.colors.text}`}>{title}</h4>
                        <p className={`text-[10px] opacity-60 ${theme.colors.text}`}>{count} Görev</p>
                    </div>
                </div>
                <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} ${theme.colors.text}`}>
                    <ChevronDown size={16} />
                </div>
            </button>
            
            <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 border-t border-dashed border-slate-200/20' : 'max-h-0 opacity-0'}`}>
                <div className="p-4 pt-2">
                    <Goals 
                        todos={todos} setTodos={setTodos} onComplete={onComplete}
                        theme={theme} targetPeriod={period} title=""
                    />
                </div>
            </div>
        </div>
    )
}

// 7 Stages Definition
const STAGES = [
    { label: 'Başlangıç', ratio: 0.0, xp: 0 },
    { label: 'Çırak', ratio: 0.16, xp: 1000 },
    { label: 'Hevesli', ratio: 0.33, xp: 5000 },
    { label: 'İstikrarlı', ratio: 0.50, xp: 10000 },
    { label: 'Uzman', ratio: 0.66, xp: 25000 },
    { label: 'Üstad', ratio: 0.83, xp: 50000 },
    { label: 'Efsane', ratio: 1.0, xp: 100000 }
];

const MetricLevel: React.FC<{ 
    label: string, 
    value: number, 
    max: number, 
    icon: React.ReactNode,
    theme: ThemeConfig 
}> = ({ label, value, max, icon, theme }) => {
    const progress = Math.min(1, value / max);
    // Find current stage index based on progress
    const currentStageIndex = STAGES.findIndex((s, i) => {
        const next = STAGES[i+1];
        return progress >= s.ratio && (!next || progress < next.ratio);
    });
    const safeStageIndex = currentStageIndex === -1 ? STAGES.length - 1 : currentStageIndex;
    const currentStageName = STAGES[safeStageIndex].label;

    return (
        <div className={`p-5 ${theme.colors.card} ${theme.colors.border} ${theme.radius} ${theme.borderStyle} ${theme.shadow}`}>
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${theme.colors.secondary}`}>
                        {icon}
                    </div>
                    <div>
                        <h4 className={`text-sm font-bold ${theme.colors.text}`}>{label}</h4>
                        <p className={`text-[10px] font-bold opacity-60 uppercase tracking-wider ${theme.colors.text}`}>{currentStageName}</p>
                    </div>
                </div>
                <div className={`text-right ${theme.colors.text}`}>
                    <span className="text-xl font-black block leading-none">{value}</span>
                    <span className="text-[9px] opacity-50 font-bold uppercase">Hedef: {max}</span>
                </div>
            </div>

            {/* Stages Visual */}
            <div className="relative pt-2 pb-6">
                {/* Connecting Line */}
                <div className="absolute top-2.5 left-0 right-0 h-0.5 bg-slate-100 rounded-full"></div>
                
                {/* Active Progress Line */}
                <div 
                    className={`absolute top-2.5 left-0 h-0.5 ${theme.colors.accent} rounded-full transition-all duration-1000`}
                    style={{ width: `${progress * 100}%` }}
                ></div>

                {/* Stage Points */}
                <div className="flex justify-between relative z-10">
                    {STAGES.map((stage, i) => {
                        const isActive = i <= safeStageIndex;
                        const isCurrent = i === safeStageIndex;
                        
                        return (
                            <div key={i} className="flex flex-col items-center group cursor-default">
                                <div 
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[8px] font-bold transition-all duration-500
                                        ${isActive 
                                            ? `${theme.colors.accent} border-white text-white shadow-md` 
                                            : 'bg-white border-slate-200 text-slate-300'}
                                        ${isCurrent ? 'scale-125 ring-2 ring-indigo-100 ring-offset-2' : ''}
                                    `}
                                >
                                    {isActive ? <Check size={10} strokeWidth={4} /> : i + 1}
                                </div>
                                <div className={`
                                    absolute top-8 text-[9px] font-bold uppercase transition-all duration-300 whitespace-nowrap
                                    ${isActive ? theme.colors.text : 'text-slate-300 opacity-0 group-hover:opacity-100'}
                                    ${isCurrent ? 'opacity-100 -translate-y-1' : ''}
                                `} style={{ 
                                    left: `${stage.ratio * 100}%`, 
                                    transform: 'translateX(-50%)' 
                                }}>
                                    {stage.label}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export const Profile: React.FC<ProfileProps> = ({ 
    stats, profile, updateProfile, theme, todos, setTodos, onTaskComplete 
}) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    // Determine Garden Stage
    const getGardenStage = () => {
        if (stats.studyMinutes < 100) return 1;
        if (stats.studyMinutes < 500) return 2;
        if (stats.studyMinutes < 1000) return 3;
        return 4;
    }

    const gardenStage = getGardenStage();
    const t = theme || THEMES.samimi;
    const colors = t.colors;
    
    const cardClass = `${colors.card} ${colors.border} ${t.radius} ${t.borderStyle} ${t.shadow}`;

    // Metrics Calculation
    const totalStudyHours = Math.floor(stats.studyMinutes / 60);
    const completedTasks = todos.filter(t => t.completed).length;
    const activeWeeks = Math.max(1, Math.ceil(stats.history.length / 7));

    const handleExamChange = (id: string) => {
        updateProfile({ exam: id as ExamType });
    }

    const handleThemeChange = (id: string) => {
        updateProfile({ themeId: id as ThemeType });
    }

    return (
        <div className={`space-y-6 pb-20 ${t.font}`}>
            {/* 1. PROFILE CARD */}
            <div className={`relative p-5 flex flex-col gap-6 ${cardClass}`}>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full border-2 border-slate-100 shadow-sm flex items-center justify-center text-3xl bg-slate-50 relative">
                        {stats.level > 10 ? '👑' : '🦁'}
                        <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${t.colors.accent} text-white flex items-center justify-center text-[10px] font-bold border-2 border-white`}>
                            {stats.level}
                        </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                        <h2 className={`text-xl font-bold truncate ${colors.text}`}>{profile.name}</h2>
                        <p className={`text-xs font-medium uppercase tracking-wider opacity-60 ${colors.text}`}>{EXAMS[profile.exam]?.name} Adayı</p>
                        
                        {/* XP PROGRESS BAR */}
                        <div className="mt-1 w-full bg-black/5 rounded-full h-1.5 overflow-hidden">
                             <div 
                                className={`h-full ${t.colors.accent} transition-all duration-1000 ease-out`} 
                                style={{ width: `${(stats.xp % 1000) / 10}%` }}
                             ></div>
                        </div>
                        <p className={`text-[9px] mt-1 opacity-50 font-bold ${colors.text}`}>{stats.xp % 1000} / 1000 XP (Sonraki Seviye)</p>
                    </div>

                    <button 
                        onClick={() => setIsSettingsOpen(true)}
                        className={`p-2 rounded-full hover:bg-black/5 transition-colors ${colors.text}`}
                    >
                        <Settings size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-black/5 pt-4">
                     <div className="text-center">
                         <div className={`text-xs font-bold uppercase opacity-50 mb-1 ${colors.text}`}>Toplam XP</div>
                         <div className={`text-lg font-black ${colors.text}`}>{stats.xp}</div>
                     </div>
                     <div className="text-center border-x border-black/5">
                         <div className={`text-xs font-bold uppercase opacity-50 mb-1 ${colors.text}`}>Seri Gün</div>
                         <div className={`text-lg font-black ${colors.text}`}>{stats.streak}</div>
                     </div>
                     <div className="text-center">
                         <div className={`text-xs font-bold uppercase opacity-50 mb-1 ${colors.text}`}>Saat</div>
                         <div className={`text-lg font-black ${colors.text}`}>{totalStudyHours}</div>
                     </div>
                </div>
            </div>

            {/* 2. SANAL BAHÇE */}
            <div className={`p-6 relative overflow-hidden h-56 ${cardClass}`}>
                 <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 opacity-80"></div>
                 
                 <div className="absolute top-4 right-4 z-10 bg-white/40 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-sky-900 border border-white/50 shadow-sm">
                     Evre {gardenStage}
                 </div>

                 <div className="absolute top-8 left-8 text-5xl animate-[float_6s_ease-in-out_infinite] opacity-80">☁️</div>
                 <div className="absolute top-6 right-6 w-12 h-12 bg-yellow-400 rounded-full blur-xl opacity-60 animate-pulse"></div>

                <div className="absolute bottom-0 left-0 right-0 h-16 bg-emerald-500/20 backdrop-blur-[2px] rounded-t-[50%] scale-150 translate-y-6"></div>

                 <div className="absolute bottom-4 left-0 right-0 flex justify-center items-end gap-4 px-8 pb-2">
                        {gardenStage >= 1 && <span className="text-3xl animate-bounce origin-bottom drop-shadow-xl" style={{animationDuration: '3s'}}>🌱</span>}
                        {gardenStage >= 2 && <span className="text-4xl animate-bounce origin-bottom drop-shadow-xl" style={{animationDuration: '2.5s'}}>🌷</span>}
                        {gardenStage >= 3 && <span className="text-5xl animate-bounce origin-bottom drop-shadow-xl" style={{animationDuration: '4s'}}>🌳</span>}
                        {gardenStage >= 4 && <span className="text-6xl animate-bounce origin-bottom drop-shadow-xl" style={{animationDuration: '3.5s'}}>🏡</span>}
                 </div>

                 <div className="absolute bottom-4 left-4 z-20">
                     <h3 className="font-bold text-emerald-900 shadow-white drop-shadow-md">Sanal Bahçe</h3>
                 </div>
            </div>

            {/* 3. HEATMAP */}
            <div className="w-full">
                <StudyHeatmap theme={t} history={stats.history} />
            </div>

            {/* 4. GOALS MANAGEMENT */}
            <div className="space-y-4">
                 <div className="flex items-center gap-2 px-1 mb-2">
                    <Target size={18} className={colors.text} />
                    <h3 className={`font-bold ${colors.text}`}>Hedef Yöneticisi</h3>
                 </div>
                 <div className="flex flex-col gap-3">
                    <GoalAccordion 
                        title="Günlük Hedefler" period="daily" 
                        todos={todos} setTodos={setTodos} onComplete={onTaskComplete} theme={t} defaultOpen={true}
                    />
                    <GoalAccordion 
                        title="Haftalık Hedefler" period="weekly" 
                        todos={todos} setTodos={setTodos} onComplete={onTaskComplete} theme={t} 
                    />
                    <GoalAccordion 
                        title="Aylık Hedefler" period="monthly" 
                        todos={todos} setTodos={setTodos} onComplete={onTaskComplete} theme={t} 
                    />
                 </div>
            </div>
            
            {/* 5. NEW METRIC LEVELS (7 Stages) */}
            <div>
                 <div className="flex items-center gap-2 px-1 mb-3">
                    <Trophy size={18} className={colors.text} />
                    <h3 className={`font-bold ${colors.text}`}>Rozetler & Seviyeler</h3>
                 </div>
                 <div className="grid gap-4">
                     <MetricLevel 
                        label="Görev Ustası" 
                        value={completedTasks} 
                        max={100} // Target for Legend
                        icon={<CheckCircle2 size={16} className="text-blue-500" />}
                        theme={t}
                     />
                     <MetricLevel 
                        label="İstikrar Serisi" 
                        value={stats.streak} 
                        max={30} // Target for Legend
                        icon={<Calendar size={16} className="text-red-500" />}
                        theme={t}
                     />
                     <MetricLevel 
                        label="Hafta Canavarı" 
                        value={activeWeeks} 
                        max={24} // Target for Legend
                        icon={<Clock size={16} className="text-yellow-500" />}
                        theme={t}
                     />
                 </div>
            </div>

            {/* 6. HISTORY */}
            <div className={`p-4 ${cardClass}`}>
                 <div className="flex items-center gap-2 mb-4 opacity-50">
                    <History size={16} className={colors.text} />
                    <h3 className={`text-xs font-bold uppercase ${colors.text}`}>Son Aktiviteler</h3>
                 </div>
                 
                 <div className="space-y-3">
                    {stats.history.length > 0 ? stats.history.slice().reverse().slice(0,5).map((log, i) => (
                            <div key={i} className={`p-3 rounded-xl border flex gap-3 items-center ${colors.bg === 'bg-black' ? 'bg-zinc-800 border-zinc-700' : 'bg-slate-50 border-slate-100'}`}>
                            <div className="flex flex-col items-center justify-center w-10 h-10 bg-white/10 rounded-lg border border-white/20">
                                <span className={`text-[9px] font-bold uppercase opacity-60 ${colors.text}`}>{new Date(log.date).toLocaleString('tr-TR', {month: 'short'})}</span>
                                <span className={`text-xs font-bold ${colors.text}`}>{new Date(log.date).getDate()}</span>
                            </div>
                            <div>
                                <p className={`text-xs font-bold ${colors.text}`}>Oturum Tamamlandı</p>
                                <p className={`text-[10px] opacity-60 ${colors.text}`}>{log.minutes} dk odak</p>
                            </div>
                            <div className="ml-auto text-green-500 font-bold text-xs">+{Math.floor(log.minutes * 10)} XP</div>
                            </div>
                    )) : (
                        <p className={`text-center text-xs py-4 opacity-50 ${colors.text}`}>Henüz kayıt yok.</p>
                    )}
                 </div>
            </div>

            {/* SETTINGS MODAL */}
            {isSettingsOpen && (
                <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className={`w-full max-w-sm p-6 space-y-6 shadow-2xl ${t.colors.bg} ${t.radius} ${t.borderStyle} ${t.colors.border}`}>
                        <div className="flex justify-between items-center border-b border-slate-200/20 pb-4">
                            <h2 className={`text-xl font-bold ${t.colors.text}`}>Ayarlar</h2>
                            <button onClick={() => setIsSettingsOpen(false)} className={`p-2 rounded-full ${t.colors.subtext} hover:opacity-100 transition-colors`}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className={`text-xs font-bold uppercase mb-2 block ${t.colors.subtext}`}>İsim Değiştir</label>
                                <input 
                                    className={`w-full ${t.colors.card} border ${t.colors.border} rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 transition-colors ${t.colors.text}`}
                                    value={profile.name}
                                    onChange={(e) => updateProfile({ name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className={`text-xs font-bold uppercase mb-2 block ${t.colors.subtext}`}>Hedef Sınav</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {Object.values(EXAMS).map(e => (
                                        <button 
                                            key={e.id}
                                            onClick={() => handleExamChange(e.id)}
                                            className={`text-xs p-3 rounded-xl border font-bold transition-all ${profile.exam === e.id ? `${t.colors.accent} border-transparent` : `${t.colors.card} ${t.colors.border} ${t.colors.text}`}`}
                                        >
                                            {e.id}
                                        </button>
                                    ))}
                                </div>
                            </div>

                             <div>
                                <label className={`text-xs font-bold uppercase mb-2 block ${t.colors.subtext}`}>Tema</label>
                                <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
                                    {Object.values(THEMES).map(themeItem => (
                                        <button 
                                            key={themeItem.id}
                                            onClick={() => handleThemeChange(themeItem.id)}
                                            className={`w-10 h-10 rounded-full border-2 shrink-0 transition-all ${themeItem.colors.accent} ${profile.themeId === themeItem.id ? 'ring-4 ring-offset-2 ring-indigo-200 border-white scale-110' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                            title={themeItem.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={() => setIsSettingsOpen(false)}
                            className={`w-full py-3.5 rounded-xl font-bold transition-colors shadow-lg ${t.colors.accent}`}
                        >
                            Kaydet & Kapat
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
