
import React, { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { Pomodoro } from './components/Pomodoro';
import { AICoach } from './components/AICoach';
import { Profile } from './components/Profile';
import { Onboarding } from './components/Onboarding';
import { ViewState, UserStats, TodoItem, UserProfile } from './types';
import { INITIAL_TODOS, MOCK_EXAM_RESULTS, EXAMS, THEMES, DEFAULT_STATS } from './constants';

const App: React.FC = () => {
  // Persistence Loading
  const loadProfile = (): UserProfile => {
      const saved = localStorage.getItem('sc_profile');
      return saved ? JSON.parse(saved) : { name: '', isOnboarded: false, exam: 'YKS', themeId: 'samimi' };
  }
  
  const loadStats = (): UserStats => {
      const saved = localStorage.getItem('sc_stats');
      if (saved) {
          return JSON.parse(saved);
      }
      // Fresh start: No mock calculation, just pure default stats
      return DEFAULT_STATS;
  }
  
  const loadTodos = (): TodoItem[] => {
      const saved = localStorage.getItem('sc_todos');
      return saved ? JSON.parse(saved) : INITIAL_TODOS;
  }

  // State
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [stats, setStats] = useState<UserStats>(loadStats);
  const [todos, setTodos] = useState<TodoItem[]>(loadTodos);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [showConfetti, setShowConfetti] = useState(false);

  // Derived State
  const currentExam = EXAMS[profile.exam] || EXAMS.YKS;
  const currentTheme = THEMES[profile.themeId] || THEMES.samimi;

  // Persistence Effects (Database Simulation)
  useEffect(() => { localStorage.setItem('sc_profile', JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem('sc_stats', JSON.stringify(stats)); }, [stats]);
  useEffect(() => { localStorage.setItem('sc_todos', JSON.stringify(todos)); }, [todos]);

  // Actions
  const updateProfile = (updates: Partial<UserProfile>) => {
      setProfile(prev => ({ ...prev, ...updates }));
  }

  const handlePomodoroComplete = (minutes: number) => {
    setStats(prev => {
        // 1. Update History
        const todayStr = new Date().toISOString().split('T')[0];
        const existingEntryIndex = prev.history.findIndex(h => h.date.startsWith(todayStr));
        let newHistory = [...prev.history];

        if (existingEntryIndex >= 0) {
            newHistory[existingEntryIndex].minutes += minutes;
        } else {
            // New day entry
            newHistory.push({ date: new Date().toISOString(), minutes });
        }

        // 2. Calculate XP (10 XP per minute)
        const earnedXP = minutes * 10;
        const newTotalXP = prev.xp + earnedXP;

        // 3. Calculate Level (Every 1000 XP = 1 Level)
        const newLevel = Math.floor(newTotalXP / 1000) + 1;

        return { 
            ...prev, 
            studyMinutes: prev.studyMinutes + minutes,
            sessionsCompleted: prev.sessionsCompleted + 1,
            xp: newTotalXP,
            level: newLevel,
            history: newHistory
        };
    });
    triggerConfetti();
  };

  const handleTaskComplete = () => {
    setStats(prev => {
        const earnedXP = 50; // 50 XP per task
        const newTotalXP = prev.xp + earnedXP;
        const newLevel = Math.floor(newTotalXP / 1000) + 1;

        return { 
            ...prev, 
            xp: newTotalXP,
            level: newLevel
        };
    });
    triggerConfetti();
  };

  const triggerConfetti = () => {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
  }

  // Render
  if (!profile.isOnboarded) {
      return <Onboarding onComplete={(p) => setProfile(p)} />;
  }

  // Determine container overflow based on view. 
  // Dashboard & Profile need scrolling. Pomodoro & Coach are fixed height apps.
  const isFixedView = currentView === ViewState.POMODORO || currentView === ViewState.COACH;

  return (
    <div 
        className={`flex flex-col h-[100dvh] font-sans transition-colors duration-500 overflow-hidden ${currentTheme.colors.bg} ${currentTheme.colors.text}`}
    >
      {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
              {[...Array(20)].map((_, i) => (
                  <div key={i} className="confetti" style={{ 
                      left: `${Math.random() * 100}vw`, 
                      animationDelay: `${Math.random() * 2}s`,
                      backgroundColor: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 4)] 
                    }}></div>
              ))}
          </div>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 w-full max-w-2xl mx-auto relative ${!isFixedView ? 'overflow-y-auto no-scrollbar' : 'overflow-hidden'}`}>
         {/* Page Transition Wrapper */}
         <div key={currentView} className={`h-full ${isFixedView ? '' : 'p-4 md:p-6 pb-24'} page-transition-wrapper`}>
            
            {currentView === ViewState.DASHBOARD && (
                <Dashboard 
                    stats={stats} 
                    todos={todos} 
                    setTodos={setTodos}
                    onTaskComplete={handleTaskComplete}
                    currentExam={currentExam} 
                    setExam={(e) => updateProfile({ exam: e.id })}
                    currentTheme={currentTheme}
                    setTheme={(t) => updateProfile({ themeId: t.id })}
                />
            )}
            
            {currentView === ViewState.POMODORO && (
                <Pomodoro onSessionComplete={handlePomodoroComplete} currentTheme={currentTheme} />
            )}
            
            {currentView === ViewState.COACH && (
                <AICoach examResults={MOCK_EXAM_RESULTS} goals={todos.map(t => t.text)} />
            )}
            
            {currentView === ViewState.PROFILE && (
                <Profile 
                    stats={stats} 
                    profile={profile}
                    updateProfile={updateProfile}
                    theme={currentTheme} 
                    results={MOCK_EXAM_RESULTS}
                    todos={todos}
                    setTodos={setTodos}
                    onTaskComplete={handleTaskComplete}
                />
            )}
         </div>
      </main>

      <BottomNav currentView={currentView} setView={setCurrentView} theme={currentTheme} />
    </div>
  );
};

export default App;
