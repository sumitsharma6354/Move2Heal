import React, { useEffect, useState } from 'react';
import { usePatient } from '../context/PatientContext';
import { api } from '../api/api';
import { useNavigate } from 'react-router-dom';
import ProgressCharts from '../components/ProgressCharts';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Settings,
    TrendingUp,
    Zap,
    Activity,
    Heart,
    ChevronRight,
    Check,
    Lock,
    Trophy,
    Dumbbell,
    Sparkles
} from 'lucide-react';

const Progress = ({ onOpenSidebar }) => {
    const { patientData, currentWeek } = usePatient();
    const navigate = useNavigate();
    const [progressData, setProgressData] = useState(null);

    useEffect(() => {
        if (patientData?.id) {
            api.getProgress(patientData.id).then(res => setProgressData(res.data)).catch(console.error);
        }
    }, [patientData]);

    if (!patientData) return null;

    const insights = progressData?.insights || [
        "Normalizing ahead of schedule",
        "Steady 5% weekly increase"
    ];

    const timelineItems = [
        { label: "Initial", icon: <Activity className="w-4 h-4" />, week: 0 },
        { label: "Mobility", icon: <Activity className="w-4 h-4" />, week: 3 },
        { label: "Strength", icon: <Dumbbell className="w-4 h-4" />, week: 6 },
        { label: "Agility", icon: <Zap className="w-4 h-4" />, week: 9 },
        { label: "Full Recovery", icon: <Trophy className="w-4 h-4" />, week: 12 }
    ];

    return (
        <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-[#f8fafc] selection:bg-teal-500/20">
            {/* Mesh Background Blobs - High Intensity Mode */}
            <div className="mesh-blob bg-teal-400/25 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
            <div className="mesh-blob bg-orange-400/15 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-3s' }} />

            {/* Header Section */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-xl px-4 md:px-10 py-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: '#f1f5f9' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigate(-1)}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-2xl transition-all text-slate-400 hover:text-teal-600"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </motion.button>
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Recovery Archive</h1>
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-600">Clinical Analytics Layer</p>
                    </div>
                </div>

                <div
                    onClick={onOpenSidebar}
                    className="h-11 w-11 rounded-2xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 cursor-pointer hover:scale-105 transition-transform"
                >
                    <img
                        alt={patientData.name || "Patient"}
                        className="h-full w-full rounded-xl object-cover bg-slate-100"
                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                    />
                </div>
            </header>

            <main className="max-w-5xl mx-auto w-full p-4 md:p-10 flex flex-col gap-10 pb-32 relative z-10">
                {/* Hero Insight Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative overflow-hidden bg-gradient-to-br from-white via-teal-100/70 to-teal-400/40 backdrop-blur-2xl rounded-[3rem] p-10 border border-teal-300/60 shadow-[0_32px_64px_-16px_rgba(20,184,166,0.3)] transition-all hover:shadow-[0_48px_96px_-24px_rgba(20,184,166,0.4)]"
                >
                    <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                        <TrendingUp className="w-64 h-64 text-teal-600" strokeWidth={3} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                        <div className="w-24 h-24 bg-teal-500 rounded-[2.5rem] flex items-center justify-center text-white shadow-xl shadow-teal-500/20 shrink-0">
                            <Sparkles className="w-12 h-12 fill-current" />
                        </div>
                        <div className="flex flex-col gap-4 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3">
                                <span className="bg-teal-600 text-white text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full shadow-lg shadow-teal-500/20 italic">
                                    {progressData?.current_recovery_pct > 50 ? "Peak Performance" : "Active Recovery"}
                                </span>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">AI Synthesis</p>
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                                {progressData?.current_recovery_pct > 0 ? "Recovery Trajectory" : "Awaiting Baseline"}
                            </h2>
                            <p className="text-slate-600 font-bold leading-relaxed max-w-2xl text-lg tracking-tight">
                                Intelligence analysis confirms your recovery index is at <span className="text-teal-600">{Math.round(progressData?.current_recovery_pct || 0)}%</span>. 
                                {progressData?.insights?.[0] || "We are tracking your protocol discipline to optimize structural dividends."}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Charts Grid */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4 px-4">
                        <div className="w-2 h-8 bg-teal-500 rounded-full" />
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Predictive Analytics</h3>
                    </div>
                    <div className="bg-gradient-to-br from-white via-teal-100/50 to-teal-300/30 backdrop-blur-2xl rounded-[3rem] p-10 border border-teal-300/50 shadow-2xl shadow-teal-500/10">
                        <ProgressCharts data={progressData?.weekly_data || []} />
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4 px-4">
                        <div className="w-2 h-8 bg-indigo-500 rounded-full" />
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Protocol Milestones</h3>
                    </div>

                    <div className="bg-gradient-to-br from-white via-indigo-100/50 to-indigo-300/30 backdrop-blur-2xl rounded-[3rem] p-12 border border-indigo-300/50 shadow-2xl shadow-indigo-500/10 overflow-hidden overflow-x-auto">
                        <div className="flex justify-between items-start min-w-[700px] relative px-6">
                            {/* Connector Line */}
                            <div className="absolute top-8 left-0 w-full h-1 bg-slate-100 border-t border-b border-slate-200/50 -z-0" />

                            {timelineItems.map((item, idx) => {
                                const isActive = currentWeek >= item.week;
                                const isCurrent = currentWeek >= item.week && (idx === timelineItems.length - 1 || currentWeek < timelineItems[idx + 1].week);

                                return (
                                    <div key={idx} className="flex flex-col items-center gap-6 relative z-10 w-36">
                                        <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all duration-500 border-2 shadow-sm ${isActive
                                            ? 'bg-teal-500 border-teal-400 text-white shadow-lg shadow-teal-500/20 scale-110'
                                            : 'bg-white border-slate-100 text-slate-400'
                                            }`}>
                                            {isActive ? <Check className="w-8 h-8 stroke-[3]" /> : item.icon}
                                        </div>
                                        <div className="text-center space-y-2">
                                            <p className={`text-[10px] font-black uppercase tracking-[0.3em] italic ${isActive ? 'text-slate-900' : 'text-slate-400'}`}>
                                                {item.label}
                                            </p>
                                            {isCurrent && (
                                                <div className="bg-teal-50 px-3 py-1 rounded-full border border-teal-100 inline-block animate-pulse shadow-sm shadow-teal-500/5">
                                                    <span className="text-[8px] font-black text-teal-600 uppercase tracking-[0.3em]">Active Phase</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Detailed Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="flex items-center gap-8 p-10 bg-gradient-to-br from-white via-teal-100/60 to-teal-300/30 backdrop-blur-2xl rounded-[3rem] border border-teal-300/50 shadow-[0_24px_48px_-12px_rgba(20,184,166,0.2)] group cursor-pointer transition-all duration-500"
                    >
                        <div className="w-20 h-20 rounded-[2rem] bg-white flex items-center justify-center text-teal-600 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all ring-1 ring-teal-100 shadow-sm shadow-teal-500/5">
                            <Zap className="w-10 h-10 fill-current" />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em] mb-2 italic">Neural Response</p>
                            <p className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">{insights[0]}</p>
                        </div>
                        <div className="p-3 bg-white/50 rounded-2xl group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                            <ChevronRight className="w-6 h-6" />
                        </div>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="flex items-center gap-8 p-10 bg-gradient-to-br from-white via-orange-100/60 to-orange-300/30 backdrop-blur-2xl rounded-[3rem] border border-orange-300/50 shadow-[0_24px_48px_-12px_rgba(249,115,22,0.2)] group cursor-pointer transition-all duration-500"
                    >
                        <div className="w-20 h-20 rounded-[2rem] bg-white flex items-center justify-center text-orange-600 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all ring-1 ring-orange-100 shadow-sm shadow-orange-500/5">
                            <Heart className="w-10 h-10 fill-current" />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] mb-2 italic">Structural Load</p>
                            <p className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">{insights[1]}</p>
                        </div>
                        <div className="p-3 bg-white/50 rounded-2xl group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                            <ChevronRight className="w-6 h-6" />
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Progress;
