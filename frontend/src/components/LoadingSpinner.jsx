import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const LoadingSpinner = ({ text = "Optimizing data..." }) => (
    <div className="flex flex-col items-center justify-center p-12 space-y-10 h-full min-h-[60vh] text-center bg-transparent">
        <div className="relative w-32 h-32">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-[2rem] border-[4px] border-slate-100 border-t-teal-500 shadow-xl shadow-teal-500/10"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-[1.5rem] border-[4px] border-slate-100 border-b-orange-500 opacity-60 shadow-lg shadow-orange-500/10"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-teal-600 animate-pulse" />
            </div>
        </div>
        <div className="space-y-4">
            <p className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">{text}</p>
            <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-[1px] bg-slate-200" />
                <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.4em] italic leading-none">Neuro-Analysis Active</p>
                <div className="w-8 h-[1px] bg-slate-200" />
            </div>
        </div>
    </div>
);

export default LoadingSpinner;
