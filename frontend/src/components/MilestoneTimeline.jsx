import React from 'react';

const MilestoneTimeline = ({ currentWeek }) => {
    return (
        <div className="bg-white/70 backdrop-blur-xl p-10 rounded-[3rem] shadow-xl shadow-slate-200/30 border border-slate-200/50 overflow-x-auto">
            <div className="flex items-start justify-between min-w-[600px] relative px-6">
                {/* Connecting Line */}
                <div className="absolute top-8 left-0 w-full h-1 bg-slate-100 border-t border-b border-slate-200/30 -z-0"></div>

                {/* Timeline Items */}
                <div className="flex flex-col items-center gap-4 relative z-10 w-24">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-teal-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 scale-110 border-2 border-teal-400">
                        <span className="material-symbols-outlined text-2xl font-black">check</span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-center text-slate-900 italic">Assessment</span>
                </div>

                <div className="flex flex-col items-center gap-4 relative z-10 w-24">
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all ${currentWeek > 3 ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-110 border-2 border-teal-400' : 'bg-white border-2 border-teal-500/20 text-teal-600 shadow-sm'}`}>
                        {currentWeek > 3 ? <span className="material-symbols-outlined text-2xl font-black">check</span> : <span className="w-3 h-3 rounded-full bg-teal-500 animate-pulse"></span>}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-center italic ${currentWeek > 3 ? 'text-slate-900' : 'text-teal-600'}`}>Mobility</span>
                </div>

                <div className="flex flex-col items-center gap-4 relative z-10 w-24">
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all ${currentWeek > 6 ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-110 border-2 border-teal-400' : currentWeek > 3 && currentWeek <= 6 ? 'bg-white border-2 border-teal-500/20 text-teal-600 shadow-sm' : 'bg-white border-2 border-slate-100 text-slate-300 shadow-sm'}`}>
                        {currentWeek > 6 ? <span className="material-symbols-outlined text-2xl font-black">check</span> : currentWeek > 3 && currentWeek <= 6 ? <span className="w-3 h-3 rounded-full bg-teal-500 animate-pulse"></span> : <span className="material-symbols-outlined text-2xl font-black">fitness_center</span>}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-center italic ${currentWeek > 6 ? 'text-slate-900' : currentWeek > 3 && currentWeek <= 6 ? 'text-teal-600' : 'text-slate-400'}`}>Strength</span>
                </div>

                <div className="flex flex-col items-center gap-4 relative z-10 w-24">
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all ${currentWeek > 9 ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20 scale-110 border-2 border-teal-400' : currentWeek > 6 && currentWeek <= 9 ? 'bg-white border-2 border-teal-500/20 text-teal-600 shadow-sm' : 'bg-white border-2 border-slate-100 text-slate-300 shadow-sm'}`}>
                        {currentWeek > 9 ? <span className="material-symbols-outlined text-2xl font-black">check</span> : currentWeek > 6 && currentWeek <= 9 ? <span className="w-3 h-3 rounded-full bg-teal-500 animate-pulse"></span> : <span className="material-symbols-outlined text-2xl font-black">lock</span>}
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-center italic ${currentWeek > 6 && currentWeek <= 9 ? 'text-teal-600' : 'text-slate-400'}`}>Agility</span>
                </div>

                <div className="flex flex-col items-center gap-4 relative z-10 w-24">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white border-2 border-slate-100 flex items-center justify-center text-slate-300 shadow-sm">
                        <span className="material-symbols-outlined text-2xl font-black">emoji_events</span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-center text-slate-400 italic">Recovery</span>
                </div>
            </div>
        </div>
    );
};

export default MilestoneTimeline;
