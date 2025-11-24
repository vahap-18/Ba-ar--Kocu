import React, { useState } from 'react';
import { UserProfile, ExamType, ThemeType } from '../types';
import { EXAMS, THEMES } from '../constants';
import { ArrowRight, Sparkles, Check } from 'lucide-react';

interface OnboardingProps {
    onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [selectedExam, setSelectedExam] = useState<ExamType>('YKS');
    const [selectedTheme, setSelectedTheme] = useState<ThemeType>('samimi');

    const handleNext = () => {
        if (step === 1 && !name.trim()) return;
        setStep(step + 1);
    };

    const handleFinish = () => {
        onComplete({
            name: name,
            exam: selectedExam,
            themeId: selectedTheme,
            isOnboarded: true
        });
    };

    return (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="max-w-md w-full space-y-8">
                
                {/* Progress Bar */}
                <div className="flex gap-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-indigo-600' : 'bg-slate-100'}`}></div>
                    ))}
                </div>

                {/* Content Steps */}
                <div className="min-h-[300px] flex flex-col justify-center">
                    
                    {step === 1 && (
                        <div className="space-y-6 text-center animate-in slide-in-from-right duration-300">
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-4xl mb-6">
                                👋
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Selam! Seni tanıyalım.</h2>
                            <p className="text-slate-500">Sana nasıl hitap etmemizi istersin?</p>
                            <input 
                                type="text" 
                                placeholder="Adın veya Takma Adın" 
                                className="w-full text-center text-2xl font-bold border-b-2 border-slate-200 focus:border-indigo-600 outline-none py-2 bg-transparent placeholder-slate-300 transition-colors"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                            />
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right duration-300">
                             <div className="text-center">
                                <h2 className="text-2xl font-bold text-slate-900">Hedefin Hangisi?</h2>
                                <p className="text-slate-500">Geri sayımı buna göre ayarlayacağız.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {Object.values(EXAMS).map((exam) => (
                                    <button
                                        key={exam.id}
                                        onClick={() => setSelectedExam(exam.id)}
                                        className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${selectedExam === exam.id ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-white text-slate-600 hover:border-indigo-200'}`}
                                    >
                                        <span className="text-3xl">{exam.icon}</span>
                                        <span className="font-bold">{exam.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right duration-300">
                             <div className="text-center">
                                <h2 className="text-2xl font-bold text-slate-900">Tarzını Seç</h2>
                                <p className="text-slate-500">Uygulama senin moduna bürünsün.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                                {Object.values(THEMES).map((theme) => (
                                    <button
                                        key={theme.id}
                                        onClick={() => setSelectedTheme(theme.id)}
                                        className={`p-3 rounded-xl border transition-all text-left flex items-center gap-3 ${selectedTheme === theme.id ? 'ring-2 ring-indigo-600 ring-offset-2' : 'hover:bg-slate-50'}`}
                                        style={{ backgroundColor: theme.colors.bg.includes('slate-9') ? '#1e293b' : theme.colors.bg.includes('yellow') ? '#fef08a' : '#f8fafc' }}
                                    >
                                        <div className={`w-4 h-4 rounded-full ${theme.colors.accent}`}></div>
                                        <span className={`font-bold text-sm ${theme.colors.bg.includes('slate-9') ? 'text-white' : 'text-slate-800'}`}>{theme.name}</span>
                                        {selectedTheme === theme.id && <Check size={16} className="ml-auto text-indigo-600" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end pt-4">
                    <button
                        onClick={step === 3 ? handleFinish : handleNext}
                        disabled={step === 1 && !name}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
                    >
                        {step === 3 ? (
                            <>Başla <Sparkles size={20} /></>
                        ) : (
                            <>Devam Et <ArrowRight size={20} /></>
                        )}
                    </button>
                </div>

            </div>
        </div>
    );
};