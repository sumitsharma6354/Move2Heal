import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePatient } from '../context/PatientContext';
import { api } from '../api/api';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Sparkles,
    Bell,
    LogOut,
    Activity,
    Accessibility,
    Timer,
    Calendar as CalendarIcon,
    ChevronRight,
    TrendingUp,
    Zap,
    ShieldPlus,
    User,
    Clock,
    Stethoscope
} from 'lucide-react';
import { tips } from '../data/tips';

const Dashboard = ({ onOpenSidebar }) => {
    const { patientData, logout, dataVersion } = usePatient();
    const navigate = useNavigate();
    const [currentPlan, setCurrentPlan] = useState(null);
    const [progressData, setProgressData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [dailyTip, setDailyTip] = useState("");

    useEffect(() => {
        // Select a random tip on component mount
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        setDailyTip(randomTip);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            if (patientData?.id) {
                setLoading(true);
                try {
                    const [planRes, progressRes] = await Promise.all([
                        api.getCurrentPlan(patientData.id),
                        api.getProgress(patientData.id)
                    ]);
                    console.log("Dashboard: Data fetched:", { plan: planRes.data, progress: progressRes.data });
                    setCurrentPlan(planRes.data);
                    setProgressData(progressRes.data);
                } catch (error) {
                    console.error("Dashboard: Data fetch failed:", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchData();
    }, [patientData?.id, dataVersion]);

    const handleGeneratePlan = async () => {
        setGenerating(true);
        const loadToast = toast.loading("Generating your personalized recovery plan...");
        try {
            const response = await api.generateInitialPlan(patientData.id);
            setCurrentPlan(response.data);
            toast.success("Recovery plan generated successfully!", { id: loadToast });
        } catch (error) {
            console.error("Failed to generate plan:", error);
            toast.error("Failed to generate plan. Please try again.", { id: loadToast });
        } finally {
            setGenerating(false);
        }
    };

    if (!patientData) return null;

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
            {/* Mesh Background Blobs - Light Mode Optimized (Increased Opacity) */}
            <div className="mesh-blob bg-teal-400/25 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
            <div className="mesh-blob bg-orange-400/15 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-5s' }} />

            {/* Premium Header */}
            <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-xl px-4 md:px-10 py-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="bg-teal-500 p-2 rounded-xl text-white shadow-lg shadow-teal-500/20">
                        <Activity className="w-5 h-5" />
                    </div>
                    <div>
                        <h2 className="text-slate-900 font-black text-lg tracking-tighter leading-tight uppercase">Move2<span className="text-teal-500">Heal</span></h2>
                        <p className="text-teal-600 text-[8px] uppercase font-black tracking-[0.3em]">Precision Care</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <nav className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <button onClick={() => navigate('/insights')} className="hover:text-teal-600 transition-colors">Insights</button>
                        <button onClick={() => navigate('/progress')} className="hover:text-teal-600 transition-colors">History</button>
                    </nav>
                    <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                        <button onClick={logout} className="p-2 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all" title="Logout">
                            <LogOut className="w-5 h-5" />
                        </button>
                        <div
                            onClick={onOpenSidebar}
                            className="h-10 w-10 rounded-xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 cursor-pointer hover:scale-105 transition-transform"
                        >
                            <img
                                alt={patientData.name || "Patient"}
                                className="h-full w-full rounded-lg object-cover bg-slate-100"
                                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                            />
                        </div>
                    </div>
                </div>
            </header>

            <motion.main
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-7xl mx-auto w-full p-4 md:p-10 flex flex-col gap-10 relative z-10"
            >
                {/* Hero section */}
                <motion.section variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-4">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100/50 text-teal-600 text-[10px] font-black uppercase tracking-[0.3em]">
                            <Sparkles className="w-3 h-3 animate-pulse" />
                            Clinical Intelligence Active
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
                            Hey, <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">{patientData.name ? patientData.name.split(' ')[0] : 'Guest'}</span>.
                        </h1>
                        <p className="text-slate-500 text-xl max-w-xl leading-relaxed font-bold tracking-tight">
                            {currentPlan
                                ? `You're currently in Phase ${currentPlan.week_number} of your protocol. The trajectory is optimal.`
                                : "Ready to architect your recovery? Let's initialize your clinical roadmap."}
                        </p>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(20, 184, 166, 0.2)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/checkin')}
                        className="btn-premium-orange h-18 px-12 text-sm font-black uppercase tracking-[0.2em] group shadow-2xl shadow-orange-500/20"
                    >
                        <Play className="w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
                        {currentPlan ? "Resume Protocol" : "Kickstart Recovery"}
                    </motion.button>
                </motion.section>

                {/* Doctor's Tip of the Day */}
                <motion.section 
                    variants={itemVariants}
                    className="relative group cursor-default"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-teal-500/10 blur-xl opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="relative bg-white/60 backdrop-blur-xl border border-teal-100/50 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center gap-6 shadow-xl shadow-teal-500/5 overflow-hidden">
                        <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 shrink-0 group-hover:rotate-6 transition-transform">
                            <Stethoscope className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em] flex items-center gap-2">
                                    <Sparkles className="w-3 h-3" />
                                    Clinical Insight of the Day
                                </span>
                            </div>
                            <p className="text-slate-700 font-bold text-lg leading-snug italic">
                                "{dailyTip}"
                            </p>
                        </div>
                        <div className="hidden md:block w-32 h-32 absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                            <Activity className="w-full h-full text-teal-900" />
                        </div>
                    </div>
                </motion.section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Progress Card */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ 
                            y: -10, 
                            scale: 1.02,
                            rotateX: 2,
                            rotateY: -2,
                            boxShadow: '0 40px 80px rgba(20, 184, 166, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.5)' 
                        }}
                        className="lg:col-span-4 bg-gradient-to-br from-white via-teal-100/70 to-teal-400/30 backdrop-blur-xl p-10 rounded-[3rem] flex flex-col items-center justify-center text-center relative overflow-hidden group border border-teal-300/50 shadow-2xl shadow-teal-500/10 transition-all duration-500"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-30">
                            <TrendingUp className="w-24 h-24 text-teal-600" />
                        </div>

                        <h3 className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] mb-12 italic">Recovery Index</h3>

                        <div className="relative inline-flex items-center justify-center">
                            {/* Circular Progress with Light Mode Gradient */}
                            <svg className="w-60 h-60 progress-ring-circle">
                                <circle className="text-slate-100" cx="120" cy="120" fill="transparent" r="105" stroke="currentColor" strokeWidth="18"></circle>
                                <circle
                                    className="text-teal-500"
                                    cx="120" cy="120" fill="transparent" r="105"
                                    stroke="currentColor"
                                    strokeDasharray="659.7"
                                    strokeDashoffset={659.7 - (659.7 * ((progressData?.current_recovery_pct || 0) / 100))}
                                    strokeLinecap="round" strokeWidth="18"
                                    style={{ filter: 'drop-shadow(0 0 12px rgba(20, 184, 166, 0.3))' }}
                                ></circle>
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-6xl font-black text-slate-900 tracking-tighter">
                                    {progressData ? `${Math.round(progressData.current_recovery_pct)}%` : "0%"}
                                </span>
                                <span className="text-[10px] text-teal-600 font-black uppercase tracking-widest mt-1">Consistency</span>
                            </div>
                        </div>

                        <div className="mt-14 space-y-3">
                            <p className="text-slate-900 font-black text-xl uppercase tracking-tight italic">{currentPlan ? "Optimal Range" : "System Idle"}</p>
                            <p className="text-slate-500 text-xs font-bold leading-relaxed max-w-[240px] mx-auto uppercase tracking-wide">
                                {currentPlan ? `Targeting ${currentPlan.intensity_level} intensity for peak outcomes.` : "Awaiting baseline diagnostic data to initialize."}
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats & Plan Grid */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Pain Level Stats */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ 
                                y: -10, 
                                scale: 1.02,
                                rotateX: 2,
                                rotateY: 2,
                                boxShadow: '0 40px 80px rgba(20, 184, 166, 0.35), inset 0 0 20px rgba(255, 255, 255, 0.4)' 
                            }}
                            className="bg-gradient-to-br from-white via-teal-100/60 to-teal-300/20 backdrop-blur-xl p-10 rounded-[3rem] border border-teal-300/50 shadow-2xl shadow-teal-500/5 flex flex-col justify-between group hover:border-teal-500/60 transition-all duration-500"
                        >
                            <div className="flex items-center justify-between">
                                <div className="bg-white p-4 rounded-2xl text-teal-600 shadow-sm ring-1 ring-teal-100 group-hover:scale-110 transition-transform">
                                    <Zap className="w-7 h-7" />
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Pain Baseline</p>
                                    <p className="text-slate-900 font-black text-lg italic">{patientData.baseline_pain || 0}/10</p>
                                </div>
                            </div>
                            <div className="mt-10">
                                <p className="text-slate-500 text-sm font-black uppercase tracking-wider mb-2">Pain Analysis</p>
                                <div className="flex items-baseline gap-3">
                                    <h4 className="text-6xl font-black text-slate-900 tracking-tighter">{patientData.baseline_pain || 0}</h4>
                                    <span className="text-teal-600 font-black uppercase text-xs tracking-[0.2em]">Intensity</span>
                                </div>
                            </div>
                            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-teal-600 uppercase tracking-widest">
                                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                                Monitoring Active
                            </div>
                        </motion.div>

                        {/* Mobility Stats */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ 
                                y: -10, 
                                scale: 1.02,
                                rotateX: -2,
                                rotateY: 2,
                                boxShadow: '0 40px 80px rgba(249, 115, 22, 0.35), inset 0 0 20px rgba(255, 255, 255, 0.4)' 
                            }}
                            className="bg-gradient-to-br from-white via-orange-100/70 to-orange-400/20 backdrop-blur-xl p-10 rounded-[3rem] border border-orange-300/50 shadow-2xl shadow-orange-500/5 flex flex-col justify-between group hover:border-orange-500/60 transition-all duration-500"
                        >
                            <div className="flex items-center justify-between">
                                <div className="bg-white p-4 rounded-2xl text-orange-600 shadow-sm ring-1 ring-orange-100 group-hover:scale-110 transition-transform">
                                    <Accessibility className="w-7 h-7" />
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Mobility Base</p>
                                    <p className="text-slate-900 font-black text-lg italic">{patientData.baseline_mobility || 0}/10</p>
                                </div>
                            </div>
                            <div className="mt-10">
                                <p className="text-slate-500 text-sm font-black uppercase tracking-wider mb-2">Range Index</p>
                                <div className="flex items-baseline gap-3">
                                    <h4 className="text-6xl font-black text-slate-900 tracking-tighter">{patientData.baseline_mobility || 0}</h4>
                                    <span className="text-orange-600 font-black uppercase text-xs tracking-[0.2em]">Active</span>
                                </div>
                            </div>
                            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-orange-600 uppercase tracking-widest">
                                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                                Optimal Flex
                            </div>
                        </motion.div>

                        {/* Clinical Context / Incident Data */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ 
                                y: -10, 
                                scale: 1.01,
                                boxShadow: '0 40px 80px rgba(99, 102, 241, 0.2), inset 0 0 30px rgba(255, 255, 255, 0.3)' 
                            }}
                            className="md:col-span-2 bg-gradient-to-br from-white via-indigo-100/50 to-indigo-300/20 backdrop-blur-xl p-10 rounded-[3rem] border border-indigo-200/40 shadow-2xl shadow-indigo-500/5 relative overflow-hidden group transition-all duration-500"
                        >
                            <div className="flex flex-col md:flex-row gap-10">
                                <div className="flex-1 space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-indigo-600 ring-1 ring-indigo-100 shadow-sm group-hover:scale-110 transition-transform">
                                            <CalendarIcon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-slate-900 font-black text-xl tracking-tight uppercase italic">Clinical Context</h3>
                                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Incident & Evaluation</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-8">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Incident Date</p>
                                            <p className="text-slate-900 font-bold">{patientData.incident_date ? new Date(patientData.incident_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not specified'}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Surgeon</p>
                                            <p className="text-slate-900 font-bold">{patientData.surgeon_name || 'Unassigned'}</p>
                                        </div>
                                        <div className="space-y-1 col-span-2">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Diagnosis / Injury</p>
                                            <p className="text-slate-900 font-bold">{patientData.injury_description || 'General Post-Op Recovery'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 bg-slate-50 rounded-[2rem] p-8 border border-slate-100 space-y-6">
                                    <div className="flex items-center gap-3">
                                        <ShieldPlus className="w-5 h-5 text-teal-600" />
                                        <h4 className="text-slate-900 font-black text-sm uppercase tracking-tight italic">Surgical Protocol</h4>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100/50">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Procedure</span>
                                            <span className="text-teal-600 font-black text-xs uppercase tracking-tight">{patientData.surgery_type || 'Standard'}</span>
                                        </div>
                                        <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100/50">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</span>
                                            <span className="text-slate-900 font-black text-xs uppercase tracking-tight">{patientData.surgery_date || 'Pending'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* This Week's Routine Card */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ 
                                y: -10, 
                                scale: 1.01,
                                boxShadow: '0 40px 80px rgba(0, 0, 0, 0.1), inset 0 0 30px rgba(255, 255, 255, 0.2)' 
                            }}
                            className="md:col-span-2 bg-gradient-to-br from-white to-slate-50/50 backdrop-blur-xl rounded-[3rem] overflow-hidden border border-slate-200/30 shadow-2xl shadow-slate-200/40 transition-all duration-500"
                        >
                            <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between bg-white/70 backdrop-blur-sm relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-transparent pointer-events-none" />
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-teal-600 ring-1 ring-teal-100 shadow-sm group-hover:rotate-12 transition-transform">
                                        <CalendarIcon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-slate-900 font-black text-xl tracking-tight uppercase">Protocol Routine</h3>
                                </div>
                                <button
                                    onClick={() => navigate('/my-plan')}
                                    className="text-teal-600 text-[10px] font-black uppercase tracking-[0.3em] hover:text-teal-500 transition-colors relative z-10"
                                >
                                    See Plan →
                                </button>
                            </div>

                            <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                                {currentPlan?.exercises && currentPlan.exercises.length > 0 ? (
                                    currentPlan.exercises.slice(0, 3).map((ex, index) => (
                                        <div key={index} className="p-8 rounded-[2rem] hover:bg-teal-50 transition-all group flex flex-col gap-6 border border-transparent hover:border-teal-100">
                                            <div className="h-14 w-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-sm">
                                                <Timer className="w-7 h-7" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-black text-slate-900 mb-2 group-hover:text-teal-700 transition-colors uppercase tracking-tight italic line-clamp-2">{ex.name}</h4>
                                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{ex.sets} Sets • {ex.reps || (ex.duration_seconds ? ex.duration_seconds + "s" : "As directed")}</p>
                                            </div>
                                            <div className="flex items-center gap-2 mt-4">
                                                <span className="px-3 py-1.5 rounded-full bg-slate-100/50 text-slate-600 text-[8px] font-black uppercase tracking-widest">
                                                    {ex.difficulty || "Clinical"}
                                                </span>
                                                <span className="px-3 py-1.5 rounded-full bg-teal-50 text-teal-600 text-[8px] font-black uppercase tracking-widest">
                                                    {ex.frequency || "Daily"}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                ) : loading ? (
                                    <div className="col-span-1 md:col-span-3 py-12 text-center">
                                        <div className="inline-flex flex-col items-center gap-4 text-slate-400">
                                            <div className="w-12 h-12 rounded-full border-2 border-slate-100 border-t-teal-500 animate-spin" />
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em]">Synchronizing Routine Data...</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="col-span-1 md:col-span-3 py-12 text-center">
                                        <div className="inline-flex flex-col items-center gap-4 text-slate-400/60">
                                            <Activity className="w-12 h-12 opacity-20" />
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em]">No protocol initialized yet</p>
                                            <p className="text-[8px] font-bold text-slate-400 max-w-[200px] mx-auto uppercase">Click the button below to architect your recovery.</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {currentPlan && (
                                <div className="px-10 pb-10 flex justify-center">
                                    <motion.button
                                        whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(13, 148, 136, 0.15)' }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => navigate('/checkin')}
                                        className="w-full md:w-auto h-16 px-16 rounded-[2rem] bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 text-[10px] font-black uppercase tracking-[0.3em] text-white italic shadow-xl shadow-teal-500/10 flex items-center justify-center gap-3 transition-all"
                                    >
                                        Tailor Next Week
                                        <Sparkles className="w-4 h-4" />
                                    </motion.button>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>

                {/* Important Action Alert */}
                {!currentPlan && (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative p-[2px] rounded-[3.5rem] bg-gradient-to-r from-orange-400 via-teal-400 to-orange-500 shadow-2xl shadow-orange-500/20"
                    >
                        <div className="bg-white/95 backdrop-blur-3xl rounded-[3.5rem] p-10 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative">
                            {/* Ambient Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-teal-500/5 pointer-events-none" />

                            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10 text-center md:text-left">
                                <div className="w-24 h-24 rounded-3xl bg-orange-500 flex items-center justify-center shadow-2xl shadow-orange-500/40 flex-shrink-0 animate-bounce">
                                    <Sparkles className="w-12 h-12 text-white" />
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Protocol Required.</h3>
                                    <p className="text-slate-500 text-lg max-w-md font-bold leading-relaxed">Our clinical engine is ready to architect your personalized recovery roadmap.</p>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleGeneratePlan}
                                disabled={generating}
                                className="btn-premium-orange min-w-[280px] text-sm font-black uppercase tracking-[0.3em] py-6 z-10 disabled:opacity-50 shadow-2xl shadow-orange-500/30"
                            >
                                {generating ? <Timer className="animate-spin w-6 h-6" /> : <Zap className="w-6 h-6 fill-current" />}
                                {generating ? "Analyzing Matrix..." : "Initialize Plan"}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </motion.main>


            {/* Premium Mobile Bottom Navigation */}
            <nav className="fixed lg:hidden bottom-0 left-0 right-0 h-24 bg-white/80 backdrop-blur-xl border-t border-slate-200 px-10 flex items-center justify-between z-[100] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <button onClick={() => navigate('/my-plan')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                    <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-teal-50 flex items-center justify-center transition-colors">
                        <Clock className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest italic">Plan</span>
                </button>
                <button onClick={() => navigate('/insights')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                    <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-teal-50 flex items-center justify-center transition-colors">
                        <Activity className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest italic">Stats</span>
                </button>
                <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-2 text-teal-600 group">
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center relative">
                        <User className="w-6 h-6" />
                        <div className="absolute -bottom-1 w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest italic">Profile</span>
                </button>
            </nav>

            {/* iPhone style indicator */}
            <div className="fixed lg:hidden bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200/50 rounded-full z-[101]" />

            {/* Footer */}
            <footer className="mt-auto p-16 pb-32 lg:pb-16 text-center border-t border-slate-200/50 bg-white/50 backdrop-blur-xl">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex items-center gap-3 opacity-60">
                        <Activity className="w-5 h-5 text-teal-500" />
                        <span className="text-slate-900 text-[10px] font-black tracking-[0.4em] uppercase">Move2Heal Clinical Systems</span>
                    </div>
                    <p className="text-slate-400 text-[8px] font-black uppercase tracking-[0.5em] leading-relaxed max-w-lg">
                        Medical Grade Analysis • HIPAA Compliant Matrix • Neural Synthesis v2.4
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Dashboard;
