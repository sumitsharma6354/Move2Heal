import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatient } from '../context/PatientContext';
import { api } from '../api/api';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    Bell,
    Activity,
    Zap,
    Accessibility,
    TrendingUp,
    Sparkles,
    CheckCircle2,
    Circle,
    Dumbbell,
    Footprints,
    Info,
    Timer,
    AlertCircle
} from 'lucide-react';

const WeeklyCheckin = () => {
    const { patientData, loadPatientDetails } = usePatient();
    const navigate = useNavigate();
    const [currentPlan, setCurrentPlan] = useState(null);
    const [painLevel, setPainLevel] = useState(5);
    const [mobilityRange, setMobilityRange] = useState(5);
    const [completedExercises, setCompletedExercises] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchCurrentPlan = async () => {
            if (patientData?.id) {
                try {
                    const response = await api.getCurrentPlan(patientData.id);
                    setCurrentPlan(response.data);
                } catch (error) {
                    console.log("No plan found for check-in");
                }
            }
        };
        fetchCurrentPlan();
    }, [patientData]);

    const toggleExercise = (exName) => {
        setCompletedExercises(prev =>
            prev.includes(exName)
                ? prev.filter(e => e !== exName)
                : [...prev, exName]
        );
    };

    const handleSubmit = async () => {
        if (!patientData?.id) return;

        setIsSubmitting(true);
        const loadToast = toast.loading("Analyzing your progress and tailoring next week's plan...");

        try {
            const checkinData = {
                patient_id: patientData.id,
                week_number: (currentPlan?.week_number || 0) + 1,
                pain_score: painLevel,
                mobility_score: mobilityRange,
                completed_exercises: completedExercises,
                patient_notes: ""
            };

            await api.submitCheckin(checkinData);
            await loadPatientDetails(patientData.id);
            toast.success("New weekly plan generated successfully!", { id: loadToast });
            navigate('/dashboard');
        } catch (error) {
            console.error("Check-in failed:", error);
            toast.error("Failed to generate new plan. Please try again.", { id: loadToast });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!patientData) return null;

    const completionPct = currentPlan?.exercises?.length
        ? Math.round((completedExercises.length / currentPlan.exercises.length) * 100)
        : 0;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-[#f8fafc] selection:bg-teal-500/20">
            {/* Mesh Background Blobs - Light Mode Optimized */}
            <div className="mesh-blob bg-teal-400/10 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
            <div className="mesh-blob bg-orange-400/5 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-3s' }} />

            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-xl px-4 md:px-10 py-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.1, backgroundColor: '#f1f5f9' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-2xl transition-all text-slate-400 hover:text-teal-600"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </motion.button>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">Clinical Protocol</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Weekly Check-in</h2>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-3 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-2xl transition-all">
                        <Bell className="w-5 h-5" />
                    </button>
                    <div className="h-11 w-11 rounded-2xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 bg-white">
                        <img
                            alt={patientData.name || "Patient"}
                            className="h-full w-full rounded-xl object-cover bg-slate-50"
                            src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                        />
                    </div>
                </div>
            </header>

            <motion.main
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-5xl mx-auto w-full p-4 md:p-10 flex flex-col gap-10 relative z-10"
            >
                {/* Weekly Completion Card */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ y: -5, boxShadow: '0 30px 60px rgba(20, 184, 166, 0.3)' }}
                    className="relative overflow-hidden bg-gradient-to-br from-white via-teal-100/60 to-teal-300/30 backdrop-blur-xl rounded-[3rem] p-10 border border-teal-300/50 shadow-2xl shadow-teal-500/10 transition-all duration-500"
                >
                    <div className="absolute top-0 right-0 p-12 opacity-10 transition-opacity group-hover:opacity-30 pointer-events-none">
                        <TrendingUp className="w-48 h-48 text-teal-600" />
                    </div>

                    <div className="flex justify-between items-end mb-10 relative z-10">
                        <div className="space-y-4">
                            <p className="text-teal-600 font-black text-[10px] uppercase tracking-[0.3em] italic">Current Trajectory</p>
                            <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Phase Analysis</h3>
                        </div>
                        <div className="text-right">
                            <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-teal-500 to-emerald-600 tracking-tighter">{completionPct}%</span>
                        </div>
                    </div>

                    <div className="relative w-full bg-slate-100 h-6 rounded-full overflow-hidden mb-8 shadow-inner border border-slate-200/50">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${completionPct}%` }}
                            transition={{ duration: 1.2, ease: "circOut" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 rounded-full"
                            style={{ boxShadow: '0 0 20px rgba(20, 184, 166, 0.2)' }}
                        />
                    </div>

                    <div className="flex items-center gap-5 bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-teal-100 flex-col md:flex-row text-center md:text-left relative z-10 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-transparent pointer-events-none" />
                        <div className="bg-teal-500 text-white p-3 rounded-2xl shadow-lg shadow-teal-500/20 relative z-10 group-hover:rotate-12 transition-transform">
                            <Sparkles className="w-6 h-6" />
                        </div>
                        <p className="text-teal-900 text-sm font-bold uppercase tracking-tight italic relative z-10">
                            {completionPct >= 80
                                ? "Superior compliance detected. Your recovery matrix is accelerating."
                                : "Consistency is the foundation of structural healing. Maintain protocol discipline."}
                        </p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Vitals Column */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-4 px-4">
                            <div className="w-2 h-8 bg-teal-500 rounded-full" />
                            <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Clinical Vitals</h3>
                        </div>

                        {/* Pain Level */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ y: -5, boxShadow: '0 30px 60px rgba(249, 115, 22, 0.25)' }}
                            className="group bg-gradient-to-br from-white via-orange-100/60 to-orange-300/30 backdrop-blur-xl rounded-[3rem] p-10 border border-orange-300/50 shadow-xl shadow-orange-200/20 hover:border-orange-500/50 transition-all duration-500"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <div className="flex items-center gap-4">
                                    <div className="bg-white p-5 rounded-[2rem] text-orange-600 group-hover:scale-110 transition-transform ring-1 ring-orange-100 shadow-sm">
                                        <Zap className="w-7 h-7 fill-current" />
                                    </div>
                                    <h4 className="font-black text-slate-900 text-xl uppercase tracking-tighter italic">Pain Index</h4>
                                </div>
                                <div className="bg-slate-50 px-6 py-3 rounded-2xl font-black text-slate-900 border border-slate-200 text-2xl shadow-sm">
                                    {painLevel}<span className="text-slate-400 text-sm tracking-widest font-bold"> / 10</span>
                                </div>
                            </div>

                            <div className="relative px-2">
                                <input
                                    type="range"
                                    min="1" max="10"
                                    value={painLevel}
                                    onChange={(e) => setPainLevel(parseInt(e.target.value))}
                                    className="w-full h-4 bg-slate-100 rounded-full appearance-none cursor-pointer accent-orange-500 border border-slate-200"
                                />
                                <div className="flex justify-between mt-8 text-[10px] font-black uppercase tracking-[0.3em]">
                                    <span className={painLevel <= 3 ? "text-teal-600 transition-colors" : "text-slate-400"}>Comfortable</span>
                                    <span className={painLevel >= 8 ? "text-orange-600 transition-colors" : "text-slate-400"}>Intense</span>
                                </div>
                            </div>
                            
                            <AnimatePresence>
                                {painLevel >= 7 && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="mt-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-4 overflow-hidden"
                                    >
                                        <div className="bg-red-500 text-white p-2 rounded-xl">
                                            <AlertCircle className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-red-900 text-[10px] font-black uppercase tracking-tight">Serious Discomfort Detected</p>
                                            <p className="text-red-700 text-[9px] font-bold leading-tight">Pain above level 7 should be reported to your doctor immediately.</p>
                                        </div>
                                        <button 
                                            onClick={() => navigate('/dashboard')}
                                            className="px-4 py-2 bg-white text-red-600 text-[9px] font-black uppercase tracking-widest rounded-xl border border-red-100 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                        >
                                            Message Dr.
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Mobility Range */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ y: -5, boxShadow: '0 30px 60px rgba(20, 184, 166, 0.25)' }}
                            className="group bg-gradient-to-br from-white via-teal-100/60 to-teal-300/30 backdrop-blur-xl rounded-[3rem] p-10 border border-teal-300/50 shadow-xl shadow-teal-200/20 hover:border-teal-500/50 transition-all duration-500"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <div className="flex items-center gap-4">
                                    <div className="bg-white p-5 rounded-[2rem] text-teal-600 group-hover:scale-110 transition-transform ring-1 ring-teal-100 shadow-sm">
                                        <Accessibility className="w-7 h-7" />
                                    </div>
                                    <h4 className="font-black text-slate-900 text-xl uppercase tracking-tighter italic">Range Analysis</h4>
                                </div>
                                <div className="bg-slate-50 px-6 py-3 rounded-2xl font-black text-slate-900 border border-slate-200 text-2xl shadow-sm">
                                    {mobilityRange}<span className="text-slate-400 text-sm tracking-widest font-bold"> / 10</span>
                                </div>
                            </div>

                            <div className="relative px-2">
                                <input
                                    type="range"
                                    min="1" max="10"
                                    value={mobilityRange}
                                    onChange={(e) => setMobilityRange(parseInt(e.target.value))}
                                    className="w-full h-4 bg-slate-100 rounded-full appearance-none cursor-pointer accent-teal-500 border border-slate-200"
                                />
                                <div className="flex justify-between mt-8 text-[10px] font-black uppercase tracking-[0.3em]">
                                    <span className={mobilityRange <= 3 ? "text-slate-400 transition-colors" : "text-slate-400"}>Restricted</span>
                                    <span className={mobilityRange >= 8 ? "text-teal-600 transition-colors" : "text-slate-400"}>Optimal Flex</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Exercises Column */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-4 px-4">
                            <div className="w-2 h-8 bg-orange-500 rounded-full" />
                            <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Protocol Audit</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {currentPlan?.exercises?.map((ex, idx) => (
                                <motion.button
                                    key={idx}
                                    variants={itemVariants}
                                    whileHover={{ y: -6, scale: 1.02, backgroundColor: '#f0fdfa' }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => toggleExercise(ex.name)}
                                    className={`p-8 rounded-[2.5rem] border-2 transition-all duration-500 flex flex-col gap-6 text-left relative overflow-hidden shadow-sm ${completedExercises.includes(ex.name)
                                        ? 'bg-gradient-to-br from-teal-50 to-white border-teal-500/40 shadow-teal-500/10'
                                        : 'bg-white border-slate-100 text-slate-400 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-500/5'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`p-4 rounded-2xl transition-all shadow-sm group-hover:scale-110 ${completedExercises.includes(ex.name) ? 'bg-teal-500 text-white shadow-teal-500/20' : 'bg-slate-50 text-slate-400'
                                            }`}>
                                            {idx % 3 === 0 ? <Dumbbell className="w-6 h-6" /> : idx % 3 === 1 ? <Accessibility className="w-6 h-6" /> : <Footprints className="w-6 h-6" />}
                                        </div>
                                        {completedExercises.includes(ex.name) && (
                                            <div className="absolute top-8 right-8">
                                                <div className="bg-teal-500 rounded-full p-1 shadow-lg shadow-teal-500/30">
                                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <h5 className={`font-black text-sm uppercase tracking-tight italic ${completedExercises.includes(ex.name) ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {ex.name}
                                        </h5>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                            <Timer className="w-3 h-3 text-teal-600" />
                                            {ex.sets} Sets • {ex.reps || (ex.duration_seconds + 's')}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                            {!currentPlan && (
                                <div className="col-span-2 text-center py-24 bg-white border-2 border-dashed border-slate-200 rounded-[3rem]">
                                    <p className="text-slate-400 font-black uppercase tracking-[0.4em] italic">Protocol Matrix Empty</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="mt-14 mb-24 flex flex-col items-center gap-10">
                    <motion.button
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(13, 148, 136, 0.2)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="w-full mt-12 py-8 rounded-[2.5rem] bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 text-sm font-black uppercase tracking-[0.4em] text-white italic shadow-2xl shadow-teal-500/20 flex items-center justify-center gap-4 group transition-all"
                    >
                        {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                        )}
                        {isSubmitting ? "Generating Protocol..." : "Generate My New Plan"}
                    </motion.button>

                    <div className="flex items-center gap-4 px-10 py-5 bg-white/70 backdrop-blur-xl rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/30">
                        <Info className="w-5 h-5 text-teal-600" />
                        <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] italic">
                            Neural Synthesis v2.4 analyzing vitals for protocol iteration
                        </p>
                    </div>
                </div>
            </motion.main>
        </div>
    );
};

export default WeeklyCheckin;
