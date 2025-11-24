import React, { useState } from 'react';
import { 
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
    PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';
import { ExamResult, UserStats, Period } from '../types';
import { MOCK_SUBJECT_DISTRIBUTION } from '../constants';
import { TrendingUp, AlertCircle, Calendar } from 'lucide-react';

interface AnalyticsProps {
  results: ExamResult[];
  userStats: UserStats;
}

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

export const Analytics: React.FC<AnalyticsProps> = ({ results, userStats }) => {
  const [period, setPeriod] = useState<Period>('weekly');

  // Prepare Real Data for Study Hours Chart
  // Taking the last 7 entries from history
  const chartData = userStats.history.slice(-7).map(h => ({
      name: new Date(h.date).toLocaleDateString('tr-TR', { weekday: 'short' }),
      value: h.minutes
  }));

  // If no history, show placeholder message or empty state in chart
  const hasData = chartData.length > 0;

  const lastScore = results[results.length - 1]?.total || 0;
  const prevScore = results[results.length - 2]?.total || 0;
  const diff = lastScore - prevScore;

  return (
    <div className="space-y-6">
      
      {/* Header & Filter */}
      <header className="flex justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Veri Merkezi</h2>
          <p className="text-slate-500 text-xs">Gerçek zamanlı takip.</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-lg">
            {(['daily', 'weekly', 'monthly'] as Period[]).map((p) => (
                <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold capitalize transition-all ${period === p ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                    {p === 'daily' ? 'Gün' : p === 'weekly' ? 'Hafta' : 'Ay'}
                </button>
            ))}
        </div>
      </header>

      {/* Net Trend Card */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-start mb-4">
             <div>
                <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-wider mb-1">GENEL NET ORTALAMASI</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-800">{lastScore}</span>
                    <div className={`flex items-center gap-1 text-xs font-bold ${diff >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {diff >= 0 ? '+' : ''}{diff} 
                        {diff >= 0 ? <TrendingUp size={12} /> : <TrendingUp size={12} className="rotate-180" />}
                    </div>
                </div>
             </div>
        </div>
        
        <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={results} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
            </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Study Hours (Bar Chart) - Real Data */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-6 text-sm">Çalışma Süresi (Dk)</h3>
           <div className="h-48">
                {hasData ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                            <Tooltip 
                                cursor={{fill: 'transparent'}}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-400 text-xs">Henüz veri yok. Pomodoro başlat!</div>
                )}
           </div>
        </div>

        {/* Subject Distribution (Pie Chart) - Mock for now as we don't track subject specific time deeply yet */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-6 text-sm">Ders Dağılımı (Tahmini)</h3>
           <div className="flex items-center">
               <div className="h-40 flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={MOCK_SUBJECT_DISTRIBUTION}
                                innerRadius={35}
                                outerRadius={55}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {MOCK_SUBJECT_DISTRIBUTION.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
               </div>
               <div className="flex-1 space-y-2">
                    {MOCK_SUBJECT_DISTRIBUTION.map((entry, index) => (
                        <div key={entry.name} className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                            <span className="text-[10px] text-slate-600 font-medium">{entry.name}</span>
                            <span className="text-[10px] font-bold text-slate-800 ml-auto">%{entry.value}</span>
                        </div>
                    ))}
               </div>
           </div>
        </div>

      </div>

    </div>
  );
};