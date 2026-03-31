import React, { useEffect, useState } from 'react';
import { usePatient } from '../context/PatientContext';
import { api } from '../api/api';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    Calendar,
    Settings,
    Sparkles,
    Timer,
    Dumbbell,
    CheckCircle2,
    FileText,
    ArrowRight,
    LayoutGrid,
    Activity,
    User,
    Clock,
    Zap,
    Stethoscope
} from 'lucide-react';

const MyPlan = ({ onOpenSidebar }) => {
    const { patientData, currentWeek } = usePatient();
    const navigate = useNavigate();
    const [planData, setPlanData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isExporting, setIsExporting] = useState(false);

    useEffect(() => {
        if (patientData) {
            setLoading(true);
            api.getPlanByWeek(patientData.id, currentWeek)
                .then(res => setPlanData(res.data))
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [patientData, currentWeek]);

    const handleExportPDF = async () => {
        setIsExporting(true);
        try {
            const res = await api.exportReport(patientData.id, currentWeek);
            const blob = new Blob([res.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Move2Heal_Week${currentWeek}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (e) {
            console.error("PDF Export failed", e);
        } finally {
            setIsExporting(false);
        }
    };

    if (loading) return <div className="h-screen flex items-center justify-center bg-white"><LoadingSpinner /></div>;

    const recoveryPct = planData?.recovery_pct || 85;
    const exercises = planData?.exercises || [];

    return (
        <div className="min-h-screen bg-[#F8FBFA] flex justify-center selection:bg-teal-500/20">
            {/* Mobile Container Mockup */}
            <div className="w-full max-w-4xl bg-white min-h-screen flex flex-col shadow-2xl relative overflow-hidden">

                {/* Header */}
                <header className="px-6 pt-8 pb-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => navigate('/dashboard')}
                            className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white"
                        >
                            <LayoutGrid className="w-6 h-6" />
                        </motion.button>
                        <div>
                            <h1 className="text-lg font-black text-slate-900 leading-tight">Weekly Plan</h1>
                            <button className="text-[10px] font-black text-teal-500 uppercase tracking-widest flex items-center gap-1 group">
                                ACE Recovery Phase <ChevronLeft className="w-3 h-3 rotate-180 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400">
                        <Calendar className="w-5 h-5 cursor-pointer hover:text-teal-500 transition-colors" />
                        <div
                            onClick={onOpenSidebar}
                            className="h-9 w-9 rounded-xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 cursor-pointer hover:scale-105 transition-transform"
                        >
                            <img
                                alt={patientData.name || "Patient"}
                                className="h-full w-full rounded-lg object-cover bg-slate-100"
                                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                            />
                        </div>
                    </div>
                </header>

                <main className="flex-1 px-6 pb-32 overflow-y-auto">
                    {/* Adapted Progress Pill */}
                    <div className="mt-4 mb-6">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6F4F1] text-[10px] font-black text-teal-600 uppercase tracking-widest italic">
                            <Sparkles className="w-3 h-3" />
                            Adapted based on progress
                        </span>
                    </div>

                    {/* ML Recovery Prediction Card */}
                    <section className="bg-gradient-to-br from-white via-teal-100/60 to-teal-300/20 backdrop-blur-xl rounded-[2.5rem] p-8 border border-teal-300/50 shadow-2xl shadow-teal-500/5 mb-8 transition-all hover:shadow-teal-500/10 hover:border-teal-400/50 group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">ML Recovery Prediction</h3>
                                <p className="text-lg font-black text-slate-900 tracking-tight">On track for recovery</p>
                            </div>
                            <span className="text-3xl font-black text-teal-500">{recoveryPct}%</span>
                        </div>

                        <div className="relative w-full h-4 bg-slate-200/50 rounded-full overflow-hidden mb-5 border border-slate-200/50 shadow-inner">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${recoveryPct}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400"
                                style={{ boxShadow: '0 0 15px rgba(20, 184, 166, 0.3)' }}
                            />
                        </div>

                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <Calendar className="w-3 h-3 text-teal-500" />
                            Predicted full mobility in <span className="text-slate-900 ml-1">12 days</span>
                        </div>
                    </section>

                    {/* Clinician Notes / Direct Protocol Message */}
                    {planData?.physiotherapist_notes && (
                        <motion.section 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-8 p-6 bg-teal-600 rounded-[2.5rem] text-white shadow-xl shadow-teal-600/20 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mt-16 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
                            <div className="flex items-start gap-4 h-full relative z-10">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
                                    <Stethoscope className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-teal-100 mb-1">Message from your Doctor</h4>
                                    <p className="text-sm font-black italic leading-relaxed tracking-tight">
                                        "{planData.physiotherapist_notes}"
                                    </p>
                                </div>
                            </div>
                        </motion.section>
                    )}

                    {/* Today's Exercises */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-black text-slate-900 tracking-tight">Today's Exercises</h2>
                            <span className="text-[10px] font-black text-teal-500 uppercase tracking-widest">{exercises.length} remaining</span>
                        </div>

                        <div className="space-y-4">
                            {exercises.map((ex, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col gap-4 relative group hover:shadow-md transition-shadow"
                                >
                                    <div className="flex gap-4">
                                        <div className="w-24 h-24 rounded-[1.5rem] bg-white ring-1 ring-slate-100 shadow-sm overflow-hidden flex-shrink-0 relative group-hover:scale-105 transition-transform">
                                            {/* Simulated Thumbnail */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-teal-50/50" />
                                            <div className="w-full h-full flex items-center justify-center text-teal-600/40">
                                                <Dumbbell className="w-10 h-10 group-hover:rotate-12 transition-transform" />
                                            </div>
                                            {/* Tag in Image */}
                                            <div className="absolute top-2.5 left-2.5 px-2 py-1 rounded-lg bg-white shadow-lg shadow-black/5 text-[8px] font-black text-orange-600 uppercase tracking-widest">
                                                {ex.difficulty}
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h4 className="text-sm font-black text-slate-900 leading-tight group-hover:text-teal-600 transition-colors uppercase italic">{ex.name}</h4>
                                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest shrink-0">{ex.duration || '15 mins'}</span>
                                            </div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed italic line-clamp-2">
                                                {ex.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-1">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1.5 text-slate-400">
                                                <FileText className="w-3.5 h-3.5" />
                                                <span className="text-[9px] font-black uppercase tracking-widest">{ex.sets} Sets</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-slate-400">
                                                <Timer className="w-3.5 h-3.5" />
                                                <span className="text-[9px] font-black uppercase tracking-widest">{ex.reps} Reps</span>
                                            </div>
                                        </div>
                                        <button className="text-[9px] font-black text-teal-500 uppercase tracking-widest flex items-center gap-1 hover:translate-x-1 transition-transform">
                                            View Details <ArrowRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </main>

                {/* (Export FAB removed as requested) */}

                {/* Bottom Navigation - Higher Visibility */}
                <nav className="absolute bottom-0 left-0 right-0 h-24 bg-white border-t border-slate-200 px-10 flex items-center justify-between z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                    <button onClick={() => navigate('/my-plan')} className="flex flex-col items-center gap-2 text-teal-600 group">
                        <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center relative">
                            <Clock className="w-6 h-6" />
                            <div className="absolute -bottom-1 w-1.5 h-1.5 bg-teal-500 rounded-full" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Plan</span>
                    </button>
                    <button onClick={() => navigate('/insights')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-slate-50 flex items-center justify-center transition-colors">
                            <Activity className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Stats</span>
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-slate-50 flex items-center justify-center transition-colors">
                            <User className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Profile</span>
                    </button>
                </nav>

                {/* iPhone style indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-100 rounded-full z-40" />
            </div>
        </div>
    );
};

export default MyPlan;
