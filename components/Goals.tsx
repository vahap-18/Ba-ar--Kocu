
import React, { useState } from 'react';
import { TodoItem, Subject, ThemeConfig } from '../types';
import { Plus, Check, Trash2, Tag, Target, Calendar } from 'lucide-react';

interface GoalsProps {
  todos: TodoItem[];
  setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
  onComplete: () => void;
  isWidget?: boolean;
  theme?: ThemeConfig;
  targetPeriod?: 'daily' | 'weekly' | 'monthly';
  title?: string;
}

export const Goals: React.FC<GoalsProps> = ({ 
  todos, setTodos, onComplete, isWidget = false, theme, 
  targetPeriod = 'daily', title 
}) => {
  const [newText, setNewText] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Subject | undefined>(undefined);
  
  // Filter todos by period
  const displayTodos = todos.filter(t => t.period === targetPeriod);
  
  const t = theme || { 
      colors: { 
          text: 'text-slate-800', 
          subtext: 'text-slate-500', 
          card: 'bg-white', 
          border: 'border-slate-200',
          secondary: 'bg-slate-100',
          bg: 'bg-slate-50',
          accent: 'bg-indigo-600',
          gradient: 'bg-white'
      },
      radius: 'rounded-xl',
      borderStyle: 'border',
      shadow: 'shadow-sm',
      font: 'font-sans',
      id: 'default' as any,
      name: 'Default'
  };

  const handleAdd = () => {
    if (!newText.trim()) return;
    const newItem: TodoItem = {
      id: Date.now().toString(),
      text: newText,
      completed: false,
      subject: selectedSubject,
      difficulty: 'medium',
      period: targetPeriod
    };
    setTodos([newItem, ...todos]);
    setNewText('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => {
      if (t.id === id) {
        if (!t.completed) {
            onComplete(); 
        }
        return { ...t, completed: !t.completed };
      }
      return t;
    }));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const placeholderText = () => {
      if (isWidget) return "Hızlı ekle...";
      switch(targetPeriod) {
          case 'daily': return "Bugün ne yapacaksın?";
          case 'weekly': return "Bu hafta hedefi ne?";
          case 'monthly': return "Bu ay neye odaklanacaksın?";
      }
  }

  return (
    <div className="space-y-4 animate-fade-in w-full h-full flex flex-col">
      {!isWidget && (
          <header className="flex justify-between items-center mb-2">
            <div>
                <h2 className={`text-lg font-bold ${t.colors.text}`}>{title || (targetPeriod === 'daily' ? 'Günlük' : targetPeriod === 'weekly' ? 'Haftalık' : 'Aylık')}</h2>
                <p className={`text-xs ${t.colors.subtext}`}>Toplam {displayTodos.length} hedef</p>
            </div>
            <div className={`p-2 rounded-full ${t.colors.secondary}`}>
                {targetPeriod === 'daily' ? <Target size={18} /> : <Calendar size={18} />}
            </div>
          </header>
      )}

      {isWidget && (
          <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                  <Target size={16} />
              </div>
              <h3 className={`font-bold ${t.colors.text}`}>Bugünün Hedefleri</h3>
          </div>
      )}

      {/* Input Section */}
      <div className={`${!isWidget ? `p-4 shadow-sm ${t.colors.card} ${t.colors.border} ${t.radius} ${t.borderStyle}` : ''}`}>
        <div className="flex gap-2 mb-2">
           <input 
              type="text" 
              placeholder={placeholderText()}
              className={`flex-1 ${!isWidget ? 'bg-slate-50' : 'bg-transparent'} border ${t.colors.border} rounded-lg px-3 py-2 text-xs outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all ${t.colors.text}`}
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
           />
           <button 
              onClick={handleAdd}
              className={`bg-slate-900 hover:bg-slate-800 text-white p-2 rounded-lg flex items-center justify-center transition-colors aspect-square`}
           >
              <Plus size={16} />
           </button>
        </div>
        {!isWidget && (
            <div className="flex flex-wrap gap-1">
            {Object.values(Subject).map(sub => (
                <button 
                    key={sub}
                    onClick={() => setSelectedSubject(selectedSubject === sub ? undefined : sub)}
                    className={`text-[9px] font-bold px-2 py-1 rounded-md border transition-all ${selectedSubject === sub ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'}`}
                >
                {sub}
                </button>
            ))}
            </div>
        )}
      </div>

      {/* List Section */}
      <div className="space-y-2 flex-1 overflow-y-auto max-h-[300px] no-scrollbar">
        {displayTodos.length === 0 && (
            <div className={`text-center ${isWidget ? 'py-4' : 'py-8'}`}>
                <p className={`text-xs font-medium opacity-50 ${t.colors.text}`}>Hedef ekle!</p>
            </div>
        )}
        {displayTodos.slice(0, isWidget ? 4 : undefined).map(todo => (
          <div key={todo.id} className={`group p-2 flex items-center gap-2 transition-all ${t.radius} ${t.borderStyle} ${todo.completed ? 'bg-green-50/20 border-green-200' : `${t.colors.card} ${t.colors.border} hover:border-indigo-300`}`}>
            <button 
              onClick={() => toggleTodo(todo.id)}
              className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all duration-300 ${todo.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-transparent hover:border-indigo-400'}`}
            >
              <Check size={10} strokeWidth={4} />
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate transition-colors ${todo.completed ? 'text-slate-400 line-through' : t.colors.text}`}>
                {todo.text}
              </p>
              {!isWidget && todo.subject && (
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-md flex items-center gap-1">
                     <Tag size={8} /> {todo.subject}
                  </span>
                </div>
              )}
            </div>
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="text-slate-300 hover:text-red-500 p-1 rounded-md hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
        {isWidget && displayTodos.length > 4 && (
             <p className={`text-center text-[10px] font-bold mt-1 opacity-50 ${t.colors.text}`}>Ve {displayTodos.length - 4} görev daha...</p>
        )}
      </div>
    </div>
  );
};
