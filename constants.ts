
import { Subject, TodoItem, ExamResult, Badge, Flashcard, StudyRoom, ExamConfig, ThemeConfig, Quote, DetailedStat, UserStats } from './types';

// --- EXAMS ---
export const EXAMS: Record<string, ExamConfig> = {
    YKS: { id: 'YKS', name: 'YKS 2026', date: new Date('2026-06-15T10:00:00'), icon: '🎓' },
    KPSS: { id: 'KPSS', name: 'KPSS 2026', date: new Date('2026-07-14T09:30:00'), icon: '🏛️' },
    AGS: { id: 'AGS', name: 'AGS 2026', date: new Date('2026-08-20T10:00:00'), icon: '⚖️' },
    LGS: { id: 'LGS', name: 'LGS 2026', date: new Date('2026-06-02T09:30:00'), icon: '🎒' },
    DGS: { id: 'DGS', name: 'DGS 2026', date: new Date('2026-06-30T10:15:00'), icon: '🚀' },
};

// --- SOUNDS ---
export const SOUND_URLS = {
    rain: 'https://cdn.freesound.org/previews/531/531947_7621434-lq.mp3', // Public domain rain sample
    cafe: 'https://cdn.freesound.org/previews/164/164786_3020967-lq.mp3', // Public domain cafe sample
    fire: 'https://cdn.freesound.org/previews/459/459955_8866385-lq.mp3', // Public domain fire sample
    alarm: 'https://cdn.freesound.org/previews/436/436531_6259021-lq.mp3' // Gentle bell
};

// --- THEMES ---
export const THEMES: Record<string, ThemeConfig> = {
    neseli: {
        id: 'neseli',
        name: 'Neşeli & Tatlı',
        colors: {
            bg: 'bg-orange-50',
            card: 'bg-white',
            text: 'text-orange-950',
            subtext: 'text-orange-400',
            accent: 'bg-orange-400 text-white',
            secondary: 'bg-yellow-100 text-yellow-800',
            gradient: 'bg-gradient-to-r from-orange-400 to-pink-400',
            border: 'border-orange-200'
        },
        font: 'font-sans',
        radius: 'rounded-[2rem]',
        shadow: 'shadow-lg shadow-orange-100',
        borderStyle: 'border-2 border-dashed'
    },
    bilgili: {
        id: 'bilgili',
        name: 'Bilgili & Ciddi',
        colors: {
            bg: 'bg-[#F5F2E9]', 
            card: 'bg-[#EAE4D3]',
            text: 'text-[#4A3B2A]',
            subtext: 'text-[#8C7B65]',
            accent: 'bg-[#8C7B65] text-white',
            secondary: 'bg-[#D6CDB8] text-[#4A3B2A]',
            gradient: 'bg-gradient-to-r from-[#4A3B2A] to-[#2C241B]',
            border: 'border-[#8C7B65]'
        },
        font: 'font-serif',
        radius: 'rounded-md',
        shadow: 'shadow-md',
        borderStyle: 'border-4 border-double'
    },
    heyecanli: {
        id: 'heyecanli',
        name: 'Heyecanlı & Asimetrik',
        colors: {
            bg: 'bg-red-50',
            card: 'bg-white',
            text: 'text-red-950',
            subtext: 'text-red-400',
            accent: 'bg-red-600 text-white',
            secondary: 'bg-red-100 text-red-700',
            gradient: 'bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500',
            border: 'border-red-200'
        },
        font: 'font-sans',
        radius: 'rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md',
        shadow: 'shadow-xl shadow-red-200',
        borderStyle: 'border-2'
    },
    samimi: {
        id: 'samimi',
        name: 'Samimi & Yumuşak',
        colors: {
            bg: 'bg-stone-50',
            card: 'bg-white',
            text: 'text-stone-800',
            subtext: 'text-stone-400',
            accent: 'bg-stone-500 text-white',
            secondary: 'bg-stone-200 text-stone-700',
            gradient: 'bg-gradient-to-r from-stone-400 to-stone-600',
            border: 'border-stone-100'
        },
        font: 'font-sans',
        radius: 'rounded-3xl',
        shadow: 'shadow-sm',
        borderStyle: 'border'
    },
    enerjik: {
        id: 'enerjik',
        name: 'Enerjik & Spor',
        colors: {
            bg: 'bg-lime-50',
            card: 'bg-white',
            text: 'text-lime-950',
            subtext: 'text-lime-600',
            accent: 'bg-lime-500 text-white',
            secondary: 'bg-cyan-100 text-cyan-800',
            gradient: 'bg-gradient-to-tr from-lime-400 to-cyan-400',
            border: 'border-lime-200'
        },
        font: 'font-sans',
        radius: 'rounded-xl',
        shadow: 'shadow-[4px_4px_0px_0px_rgba(132,204,22,0.4)]',
        borderStyle: 'border-2'
    },
    cilgin: {
        id: 'cilgin',
        name: 'Çılgın (Pop Art)',
        colors: {
            bg: 'bg-yellow-400',
            card: 'bg-white',
            text: 'text-black font-black',
            subtext: 'text-slate-800 font-bold',
            accent: 'bg-pink-500 hover:bg-pink-600 text-white',
            secondary: 'bg-cyan-300 text-black',
            gradient: 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-300 via-purple-500 to-pink-500 border-4 border-black',
            border: 'border-black'
        },
        font: 'font-mono',
        radius: 'rounded-xl',
        shadow: 'shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]',
        borderStyle: 'border-4'
    },
    sade: {
        id: 'sade',
        name: 'Sade & Minimal',
        colors: {
            bg: 'bg-white',
            card: 'bg-gray-50',
            text: 'text-gray-900',
            subtext: 'text-gray-500',
            accent: 'bg-black text-white',
            secondary: 'bg-gray-200 text-gray-800',
            gradient: 'bg-gradient-to-r from-gray-700 to-black',
            border: 'border-gray-200'
        },
        font: 'font-sans',
        radius: 'rounded-lg',
        shadow: 'shadow-none',
        borderStyle: 'border'
    },
    prenses: {
        id: 'prenses',
        name: 'Prenses & Rüya',
        colors: {
            bg: 'bg-pink-50',
            card: 'bg-white/80 backdrop-blur-md',
            text: 'text-pink-950',
            subtext: 'text-pink-400',
            accent: 'bg-pink-400 text-white',
            secondary: 'bg-purple-100 text-purple-700',
            gradient: 'bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300',
            border: 'border-pink-200'
        },
        font: 'font-serif',
        radius: 'rounded-[2.5rem]',
        shadow: 'shadow-xl shadow-pink-100',
        borderStyle: 'border border-pink-100'
    },
    dobra: {
        id: 'dobra',
        name: 'Dobra & Brutalist',
        colors: {
            bg: 'bg-slate-300',
            card: 'bg-slate-200',
            text: 'text-slate-900',
            subtext: 'text-slate-600',
            accent: 'bg-blue-700 text-white',
            secondary: 'bg-slate-400 text-slate-900',
            gradient: 'bg-gradient-to-b from-blue-800 to-slate-900',
            border: 'border-slate-900'
        },
        font: 'font-mono',
        radius: 'rounded-none',
        shadow: 'shadow-none',
        borderStyle: 'border-4'
    },
    koyu: {
        id: 'koyu',
        name: 'Koyu Mod',
        colors: {
            bg: 'bg-black',
            card: 'bg-zinc-900',
            text: 'text-zinc-100',
            subtext: 'text-zinc-500',
            accent: 'bg-indigo-600 text-white',
            secondary: 'bg-zinc-800 text-indigo-300',
            gradient: 'bg-gradient-to-r from-zinc-900 to-black',
            border: 'border-zinc-800'
        },
        font: 'font-sans',
        radius: 'rounded-2xl',
        shadow: 'shadow-2xl shadow-zinc-900',
        borderStyle: 'border'
    },
    yarikoyu: {
        id: 'yarikoyu',
        name: 'Yarı Koyu (Teknik)',
        colors: {
            bg: 'bg-slate-900',
            card: 'bg-slate-800',
            text: 'text-slate-100',
            subtext: 'text-slate-400',
            accent: 'bg-teal-500 text-white',
            secondary: 'bg-slate-700 text-teal-200',
            gradient: 'bg-gradient-to-br from-slate-800 to-slate-950',
            border: 'border-slate-700'
        },
        font: 'font-mono',
        radius: 'rounded-sm',
        shadow: 'shadow-lg',
        borderStyle: 'border'
    }
};

export const MOTIVATION_QUOTES: Quote[] = [
    { text: "Başarı, her gün tekrarlanan küçük çabaların toplamıdır.", author: "Robert Collier" },
    { text: "Gelecek, bugün ne yaptığına bağlıdır.", author: "Mahatma Gandhi" },
    { text: "Durmadığın sürece ne kadar yavaş gittiğinin bir önemi yoktur.", author: "Konfüçyüs" },
    { text: "Zorluklar, başarının değerini artıran süslerdir.", author: "Moliere" },
    { text: "Hayallerinin peşinden git, onlar yolu biliyor.", author: "Anonim" },
    { text: "Yorgun olduğunda dinlenmeyi öğren, bırakmayı değil.", author: "Banksy" },
];

export const INITIAL_TODOS: TodoItem[] = [
  { id: '1', text: 'Hoşgeldin! İlk hedefini ekle.', completed: false, difficulty: 'easy', period: 'daily' },
];

export const DEFAULT_STATS: UserStats = {
    xp: 0,
    level: 1,
    streak: 0,
    studyMinutes: 0,
    coins: 0,
    sessionsCompleted: 0,
    history: []
};

// Clean slate for production
export const MOCK_HISTORY: { date: string; minutes: number }[] = [];

export const MOCK_EXAM_RESULTS: ExamResult[] = [];

export const BADGES: Badge[] = [];

export const MOCK_FLASHCARDS: Flashcard[] = [
  { id: '1', front: 'Örnek Soru: Paragrafta ana düşünce nedir?', back: 'Yazarın okuyucuya vermek istediği temel mesajdır.', subject: Subject.TURKISH, nextReview: new Date(), status: 'new' },
  { id: '2', front: 'Örnek Soru: Üslü sayılarda çarpma işleminde tabanlar aynıysa ne yapılır?', back: 'Üsler toplanır.', subject: Subject.MATH, nextReview: new Date(), status: 'new' },
  { id: '3', front: 'Örnek Soru: Hücrenin enerji santrali neresidir?', back: 'Mitokondri.', subject: Subject.SCIENCE, nextReview: new Date(), status: 'new' },
];

export const STUDY_ROOMS: StudyRoom[] = [];

export const COMMUNITY_POSTS = [];

export const MOCK_WEEKLY_DATA = [];

export const MOCK_SUBJECT_DISTRIBUTION = [];

export const DAILY_CHALLENGES = [
    "20 Paragraf sorusu çöz",
    "Hiç mola vermeden 1 saat çalış",
    "10 Kelime ezberle",
    "Matematik konu özeti çıkar",
    "30 Sayfa kitap oku",
    "Geçmiş denemeni analiz et",
    "Sabah 07:00'den önce kalk",
    "Telefondan 1 saat uzak dur"
];
