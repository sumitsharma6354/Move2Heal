import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
        case 'easy': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
        case 'moderate': return 'text-teal-600 bg-teal-50 border-teal-100';
        case 'hard': return 'text-orange-600 bg-orange-50 border-orange-100';
        default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
};

const getIcon = (diff) => {
    switch (diff?.toLowerCase()) {
        case 'easy': return 'fitness_center';
        case 'hard': return 'accessibility_new';
        default: return 'directions_walk';
    }
};

const ExerciseCard = ({ exercise }) => {
    const [expanded, setExpanded] = useState(false);
    const diffColor = getDifficultyColor(exercise.difficulty);

    return (
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2.5rem] border border-slate-200/50 shadow-xl shadow-slate-200/20 flex gap-6 items-start w-full cursor-pointer transition-all hover:border-teal-500/20 hover:shadow-teal-500/10 group" onClick={() => setExpanded(!expanded)}>
            <div className="w-20 h-20 bg-teal-50 rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-sm ring-1 ring-teal-100 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-teal-600 text-4xl italic">{getIcon(exercise.difficulty)}</span>
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xl font-black text-slate-900 tracking-tighter truncate uppercase italic">{exercise.name}</h4>
                    <span className={`px-3 py-1 text-[9px] font-black rounded-lg uppercase tracking-[0.2em] border shadow-sm ${diffColor}`}>
                        {exercise.difficulty}
                    </span>
                </div>
                <p className={`text-[13px] font-bold text-slate-500 leading-relaxed uppercase tracking-tight italic mb-4 ${expanded ? "" : "line-clamp-2"}`}>
                    {exercise.description}
                </p>

                <AnimatePresence>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-orange-50 p-4 flex gap-3 rounded-2xl border border-orange-100 mt-2 mb-4 shadow-sm">
                                <span className="material-symbols-outlined text-orange-600 text-lg">warning</span>
                                <p className="text-[11px] font-black text-orange-900 uppercase tracking-widest leading-relaxed italic">{exercise.precaution || "Proceed with clinical precision"}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex items-center justify-between mt-2">
                    <div className="px-5 py-2 bg-slate-50 border border-slate-200/50 text-slate-900 text-[10px] font-black uppercase tracking-[0.3em] rounded-2xl shadow-sm italic">
                        {exercise.sets} sets x {exercise.reps || "time"}
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/50 flex items-center justify-center transition-all group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 shadow-sm">
                        <span className="material-symbols-outlined text-lg transition-transform duration-500" style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0)' }}>
                            arrow_forward_ios
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExerciseCard;
