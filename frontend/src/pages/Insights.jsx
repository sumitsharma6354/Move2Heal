import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    LineChart,
    Line
} from 'recharts';
import {
    TrendingUp,
    Activity,
    Heart,
    CheckCircle2,
    Sparkles,
    ArrowUpRight,
    Clock,
    Zap,
    Plus,
    User
} from 'lucide-react';
import { usePatient } from '../context/PatientContext';
import { api } from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Insights = ({ onOpenSidebar }) => {
    const { patientData } = usePatient();
    const navigate = useNavigate();
    const [progressData, setProgressData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (patientData?.id) {
            api.getProgress(patientData.id)
                .then(res => setProgressData(res.data))
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [patientData]);

    if (loading) return <div className="h-screen flex items-center justify-center bg-white"><LoadingSpinner /></div>;

    // Derived Data for Visuals
    const stats = [
        { label: 'Avg. Recovery Rate', value: '88.4%', change: '+2.4%', icon: TrendingUp, color: 'teal' },
        { label: 'Patient Wellness', value: '92.0%', change: '+5.1%', icon: Heart, color: 'emerald' },
        { label: 'Active Sessions', value: '14', change: '-1', icon: Activity, color: 'orange' },
    ];

    const hasRealData = progressData?.weekly_data && progressData.weekly_data.length > 0;

    const recoveryData = hasRealData ? progressData.weekly_data.map(d => ({
        name: `Week ${d.week}`,
        predicted: d.ml_predicted_pct,
        actual: d.mobility_score * 10
    })) : [
        { name: 'W1', predicted: 20, actual: 18 },
        { name: 'W2', predicted: 40, actual: 45 },
        { name: 'W3', predicted: 60, actual: 55 },
        { name: 'W4', predicted: 85, actual: 88 }
    ];

    const painData = hasRealData ? progressData.weekly_data.map(d => ({
        time: `Week ${d.week}`,
        value: d.pain_score
    })) : [
        { time: '09:00', value: 8 },
        { time: '12:00', value: 6 },
        { time: '15:00', value: 4 },
        { time: '18:00', value: 5 },
        { time: '21:00', value: 3 }
    ];

    return (
        <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-[#f8fafc] selection:bg-teal-500/20">
            {/* Mesh Background Blobs - Light Mode Optimized */}
            <div className="mesh-blob bg-teal-400/20 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
            <div className="mesh-blob bg-emerald-400/10 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-5s' }} />

            <div className="max-w-7xl mx-auto w-full p-6 lg:p-12 space-y-12 relative z-10">

                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Analytics & Insights</h1>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Predictive clinical data for your recovery trajectory.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-3 hover:bg-slate-50 transition-all shadow-sm">
                            <Clock className="w-4 h-4" />
                            Last 30 Days
                        </button>
                        <button className="px-8 py-3 bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-teal-700 transition-all shadow-xl shadow-teal-500/20 italic">
                            <Plus className="w-4 h-4" />
                            Export Report
                        </button>
                        <div
                            onClick={onOpenSidebar}
                            className="h-12 w-12 rounded-2xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 cursor-pointer hover:scale-105 transition-transform"
                        >
                            <img
                                alt={patientData.name || "Patient"}
                                className="h-full w-full rounded-xl object-cover bg-slate-100"
                                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                            />
                        </div>
                    </div>
                </header>

                {/* Top Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stats.map((stat, idx) => {
                        const colorConfig = {
                            teal: 'from-white via-teal-50/50 to-teal-100/40 border-teal-200/50 hover:border-teal-500/40 shadow-teal-500/10',
                            emerald: 'from-white via-emerald-50/50 to-emerald-100/40 border-emerald-200/50 hover:border-emerald-500/40 shadow-emerald-500/10',
                            orange: 'from-white via-orange-50/50 to-orange-100/40 border-orange-200/50 hover:border-orange-500/40 shadow-orange-500/10',
                            slate: 'from-white via-slate-50/50 to-slate-100/40 border-slate-200/50 hover:border-slate-500/40 shadow-slate-500/10'
                        };

                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -5 }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className={`bg-gradient-to-br ${colorConfig[stat.color] || colorConfig.teal} backdrop-blur-xl p-10 rounded-[3rem] border shadow-2xl transition-all duration-500 relative overflow-hidden group flex flex-col justify-between`}
                            >
                                <div className={`w-14 h-14 rounded-2xl ${stat.color === 'teal' ? 'bg-white text-teal-600 shadow-sm ring-1 ring-teal-100' : stat.color === 'emerald' ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-100' : stat.color === 'orange' ? 'bg-white text-orange-600 shadow-sm ring-1 ring-orange-100' : 'bg-white text-slate-600 shadow-sm ring-1 ring-slate-100'} flex items-center justify-center mb-10 group-hover:scale-110 transition-transform`}>
                                    <stat.icon className="w-7 h-7" />
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase italic">{stat.label}</p>
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter italic">{stat.value}</h2>
                                    </div>
                                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${stat.change.startsWith('+') ? 'bg-emerald-50/80 text-emerald-600 border-emerald-100' : 'bg-orange-50/80 text-orange-600 border-orange-100'} backdrop-blur-sm`}>
                                        {stat.change}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Recovery Comparison Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-7 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40"
                    >
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic mb-1">Predicted vs Actual Recovery</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trajectory analysis for current cycle</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-slate-100" />
                                    <span className="text-[10px] font-black uppercase text-slate-400">Target</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-teal-500" />
                                    <span className="text-[10px] font-black uppercase text-slate-900 italic">Actual</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={recoveryData}>
                                    <defs>
                                        <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0d9488" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#0d9488" stopOpacity={0.1} />
                                        </linearGradient>
                                        <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.05} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} dy={10} />
                                    <YAxis hide />
                                    <Tooltip
                                        cursor={{ stroke: '#e2e8f0', strokeWidth: 2, fill: 'transparent' }}
                                        contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', cursor: 'default' }}
                                    />
                                    <Area type="monotone" dataKey="predicted" stroke="#94a3b8" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#predictedGradient)" />
                                    <Area type="monotone" dataKey="actual" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#actualGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Pain Threshold Trend */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-5 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden"
                    >
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic mb-1">Pain Threshold Trend</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reported VAS Index (24h)</p>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-100">
                                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                                <span className="text-[8px] font-black text-teal-600 uppercase tracking-widest">Live Sync</span>
                            </div>
                        </div>

                        <div className="h-[250px] -mx-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={painData}>
                                    <defs>
                                        <linearGradient id="painGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0d9488" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100">
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{payload[0].payload.time}</p>
                                                        <p className="text-xl font-black text-slate-900 leading-none">{payload[0].value}/10</p>
                                                    </div>
                                                );
                                            }
                                            return null;
                                        }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#painGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-teal-600">
                                    <Zap className="w-5 h-5 fill-current" />
                                </div>
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">Intensity Stabilizing</span>
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-slate-300" />
                        </div>
                    </motion.div>
                </div>

                {/* Roadmap & Insight Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Patient Recovery Roadmap */}
                    <div className="lg:col-span-8 bg-gradient-to-br from-white via-teal-50/60 to-teal-100/50 backdrop-blur-xl p-10 rounded-[3rem] border border-teal-200/60 shadow-2xl shadow-slate-200/40">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic mb-8">Recovery Roadmap</h3>

                        <div className="space-y-10 relative">
                            <div className="absolute top-0 left-6 bottom-0 w-0.5 bg-slate-50" />

                            {[
                                { label: 'Initial Assessment', desc: 'Clinical baseline established across 12 mobility metrics.', date: 'June 12, 2026', status: 'completed' },
                                { label: 'Phase 1: Stabilization', desc: 'Targeting core neural pathways for joint alignment.', date: 'In Progress', status: 'active' },
                                { label: 'Phase 2: Active Load', desc: 'Increasing isometric tension and structural capacity.', date: 'Upcoming', status: 'pending' }
                            ].map((item, id) => (
                                <div key={id} className="flex gap-8 relative z-10">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ring-4 ring-white shadow-sm ${item.status === 'completed' ? 'bg-emerald-500 text-white' :
                                        item.status === 'active' ? 'bg-teal-500 text-white animate-pulse' :
                                            'bg-slate-100 text-slate-300'
                                        }`}>
                                        {item.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className={`text-lg font-black tracking-tight uppercase italic ${item.status === 'pending' ? 'text-slate-400' : 'text-slate-900'}`}>{item.label}</h4>
                                            <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${item.status === 'completed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                item.status === 'active' ? 'bg-teal-50 text-teal-600 border border-teal-100' :
                                                    'bg-slate-50 text-slate-400 border border-slate-100'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-500 uppercase tracking-tight italic mb-1">{item.desc}</p>
                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest tracking-[0.2em]">{item.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Predictive Insight */}
                    <div className="lg:col-span-4 bg-gradient-to-br from-emerald-800 via-emerald-900 to-[#064e3b] backdrop-blur-3xl rounded-[3rem] p-10 overflow-hidden relative group border border-emerald-500/30 shadow-2xl shadow-emerald-900/40 transition-all duration-500 hover:shadow-emerald-500/20">
                        <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-64 h-64 text-emerald-100" />
                        </div>

                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-800 text-emerald-300 text-[10px] font-black uppercase tracking-widest border border-emerald-700">
                                    <Sparkles className="w-3 h-3" />
                                    Predictive Insight
                                </div>
                                <p className="text-2xl font-black text-emerald-50 leading-tight italic tracking-tight uppercase">
                                    Based on current gait improvements, you are tracking <span className="text-emerald-400">12 days ahead</span> of the standard post-op protocol.
                                </p>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/my-plan')}
                                className="w-full py-5 bg-white rounded-3xl text-[10px] font-black text-emerald-950 uppercase tracking-[0.3em] italic shadow-2xl shadow-emerald-500/20"
                            >
                                Optimize Routine →
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Premium Mobile Bottom Navigation */}
                <nav className="fixed lg:hidden bottom-0 left-0 right-0 h-24 bg-white/80 backdrop-blur-xl border-t border-slate-200 px-10 flex items-center justify-between z-[100] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                    <button onClick={() => navigate('/my-plan')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-teal-50 flex items-center justify-center transition-colors">
                            <Clock className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Plan</span>
                    </button>
                    <button onClick={() => navigate('/insights')} className="flex flex-col items-center gap-2 text-teal-600 group">
                        <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center relative">
                            <Activity className="w-6 h-6" />
                            <div className="absolute -bottom-1 w-1.5 h-1.5 bg-teal-500 rounded-full" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Stats</span>
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-2 text-slate-500 hover:text-teal-600 transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-transparent group-hover:bg-teal-50 flex items-center justify-center transition-colors">
                            <User className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest italic">Profile</span>
                    </button>
                </nav>

                {/* iPhone style indicator */}
                <div className="fixed lg:hidden bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200/50 rounded-full z-[101]" />
            </div>
        </div>
    );
};

export default Insights;
