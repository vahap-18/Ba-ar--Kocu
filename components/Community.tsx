import React from 'react';
import { COMMUNITY_POSTS, STUDY_ROOMS } from '../constants';
import { Users, MessageCircle, Heart, Share2, Video, Headphones } from 'lucide-react';

export const Community: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in h-full">
        {/* Feed Section */}
        <div className="lg:col-span-2 space-y-6">
            <header>
                <h2 className="text-2xl font-bold text-slate-800">Topluluk Akışı</h2>
                <p className="text-slate-500">Diğer öğrenciler neler yapıyor?</p>
            </header>

            <div className="space-y-4">
                {/* Create Post Mock */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-xl">😎</div>
                    <input type="text" placeholder="Bugün neler başardın? Paylaş..." className="flex-1 bg-slate-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-indigo-100" />
                </div>

                {COMMUNITY_POSTS.map(post => (
                    <div key={post.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-xl border border-slate-200">{post.avatar}</div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{post.user}</h4>
                                    <p className="text-xs text-slate-400">{post.timestamp}</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-slate-700 text-sm mb-4 leading-relaxed">{post.content}</p>
                        <div className="flex items-center gap-6 text-slate-400">
                            <button className="flex items-center gap-1.5 text-xs font-bold hover:text-red-500 transition-colors">
                                <Heart size={16} /> {post.likes}
                            </button>
                            <button className="flex items-center gap-1.5 text-xs font-bold hover:text-blue-500 transition-colors">
                                <MessageCircle size={16} /> Yorum Yap
                            </button>
                            <button className="ml-auto text-slate-300 hover:text-slate-500">
                                <Share2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Study Rooms Section */}
        <div className="space-y-6">
             <header>
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Video className="text-red-500 w-5 h-5" /> Canlı Odalar
                </h2>
                <p className="text-slate-500 text-sm">Birlikte çalış, motive ol.</p>
            </header>

            <div className="space-y-3">
                {STUDY_ROOMS.map(room => (
                    <div key={room.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{room.name}</h4>
                            <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Canlı
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 mb-3">{room.subject} çalışılıyor</p>
                        <div className="flex items-center justify-between">
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-slate-400 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white">+{room.participants}</div>
                            </div>
                            <button className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                Katıl
                            </button>
                        </div>
                    </div>
                ))}

                <div className="p-4 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl text-white text-center mt-6 shadow-lg shadow-purple-200">
                    <Headphones className="mx-auto w-8 h-8 mb-2 opacity-80" />
                    <h4 className="font-bold mb-1">Study FM</h4>
                    <p className="text-xs text-purple-100 mb-3">Odaklanmak için lo-fi müzikler.</p>
                    <button className="bg-white/20 hover:bg-white/30 w-full py-2 rounded-lg text-xs font-bold transition-colors">
                        Dinle 🎵
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};