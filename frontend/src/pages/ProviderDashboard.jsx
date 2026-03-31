import React, { useEffect, useState } from 'react';
import { api } from '../api/api';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDoctor } from '../context/DoctorContext';
import { Users, Activity, AlertTriangle, ChevronRight, Search, Filter, LogOut, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ProviderDashboard = () => {
    const { selectedDoctor, logout } = useDoctor();
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (!selectedDoctor) {
            navigate('/doctor/login');
            return;
        }

        const fetchSummary = async () => {
            try {
                const response = await api.getDoctorPatients(selectedDoctor.name);
                setPatients(response.data);
            } catch (error) {
                console.error("Failed to fetch provider summary:", error);
                toast.error("Could not load clinical data.");
            } finally {
                setLoading(false);
            }
        };
        fetchSummary();
    }, [selectedDoctor, navigate]);

    const filteredPatients = patients.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.injury_type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getRiskStyles = (level) => {
        switch(level) {
            case 'High': return {
                badge: 'bg-orange-500/10 text-orange-600 border-orange-200/50 shadow-[0_0_20px_rgba(249,115,22,0.1)]',
                accent: 'bg-orange-500',
                glow: 'shadow-orange-500/20'
            };
            case 'Moderate': return {
                badge: 'bg-amber-500/10 text-amber-600 border-amber-200/50 shadow-[0_0_20px_rgba(245,158,11,0.1)]',
                accent: 'bg-amber-500',
                glow: 'shadow-amber-500/20'
            };
            default: return {
                badge: 'bg-emerald-500/10 text-emerald-600 border-emerald-200/50 shadow-[0_0_20px_rgba(16,185,129,0.1)]',
                accent: 'bg-emerald-500',
                glow: 'shadow-emerald-500/20'
            };
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFEFE] p-6 md:p-10 relative overflow-hidden">
            {/* Mesh Gradient Background Accents */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-50/50 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-50/40 blur-[100px] rounded-full pointer-events-none" />

            <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-4 mb-1">
                        <motion.div 
                            whileHover={{ rotate: 10, scale: 1.1 }}
                            className="bg-teal-600 p-3 rounded-2xl text-white shadow-2xl shadow-teal-600/30"
                        >
                            <Users className="w-7 h-7" />
                        </motion.div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">
                            Clinical <span className="text-teal-600">Portal</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] ml-1">Live Recovery Matrix • AI Oversight</p>
                </div>

                <div className="flex items-center gap-8">
                    <div className="flex flex-col items-end">
                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Authenticated Provider</span>
                        <div className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-100 rounded-2xl shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                            <p className="text-xs font-black text-slate-900 italic uppercase tracking-tight">Dr. {selectedDoctor?.name}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group/search">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within/search:text-teal-500 transition-colors" />
                            <input 
                                type="text"
                                placeholder="Search clinical records..."
                                className="pl-14 pr-8 py-4 bg-white/60 backdrop-blur-md border border-slate-200 rounded-[1.5rem] w-full md:w-80 focus:ring-4 ring-teal-500/5 outline-none font-bold text-sm text-slate-900 transition-all shadow-xl shadow-slate-200/20 focus:bg-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button 
                            onClick={() => {
                                logout();
                                navigate('/doctor/login');
                            }}
                            className="p-4 bg-white border border-slate-200 rounded-[1.5rem] text-slate-400 hover:text-orange-600 hover:border-orange-200 transition-all shadow-xl shadow-slate-200/20 group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-orange-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <LogOut className="w-5 h-5 relative z-10" />
                        </button>
                    </div>
                </div>
            </header>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4 text-slate-400">
                    <div className="w-10 h-10 border-4 border-slate-200 border-t-teal-600 rounded-full animate-spin" />
                    <p className="font-black text-[10px] uppercase tracking-widest">Synchronizing Clinical Data...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPatients.map((patient, index) => {
                        const style = getRiskStyles(patient.risk_level);
                        return (
                            <motion.div
                                key={patient.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ 
                                    delay: index * 0.08,
                                    duration: 0.6,
                                    ease: [0.23, 1, 0.32, 1]
                                }}
                                onClick={() => navigate(`/provider/patient/${patient.id}`)}
                                whileHover={{ 
                                    y: -12, 
                                    scale: 1.02,
                                    rotateX: 2,
                                    rotateY: -2,
                                    boxShadow: '0 40px 100px -20px rgba(0,0,0,0.12), inset 0 0 20px rgba(255, 255, 255, 0.4)' 
                                }}
                                className={`bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[3rem] p-10 transition-all group cursor-pointer relative overflow-hidden ring-1 ring-inset ring-white hover:ring-1 ${style.accent.replace('bg-', 'ring-').replace('500', '500/30')} ${style.glow.replace('shadow-', 'shadow-[0_0_20px_rgba(0,0,0,0.05)] ')}`}
                            >
                                {/* Floating Background Accent */}
                                <div className={`absolute top-0 right-0 w-40 h-40 -mr-20 -mt-20 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity blur-3xl pointer-events-none ${style.accent}`} />

                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div className="flex items-center gap-6">
                                        <div className="relative">
                                            <div className="w-16 h-16 rounded-[1.75rem] bg-slate-100 flex items-center justify-center overflow-hidden ring-4 ring-white shadow-xl shadow-slate-200/50 group-hover:scale-110 transition-transform duration-500">
                                                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patient.name}`} alt="" />
                                            </div>
                                            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-white z-10 ${style.accent} ${style.glow} shadow-lg`} />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic mb-1 group-hover:text-teal-600 transition-colors uppercase">{patient.name}</h3>
                                            <div className="flex items-center gap-2">
                                                <div className="w-1 h-1 rounded-full bg-slate-300" />
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{patient.injury_type}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest flex items-center gap-2 ${style.badge}`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${style.accent}`} />
                                        {patient.risk_level} Risk
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 mb-10 relative z-10">
                                    <div className="bg-gradient-to-br from-slate-50 to-slate-200/50 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-200/30 group-hover:from-white group-hover:to-slate-50 transition-all duration-500 shadow-sm ring-1 ring-slate-200/50 shadow-[0_0_15px_rgba(148,163,184,0.05)]">
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Treatment Week</p>
                                        <p className="text-4xl font-black text-slate-900 italic tracking-tighter">W{patient.current_week}</p>
                                    </div>
                                    <div className="bg-gradient-to-br from-emerald-50 to-teal-100/60 backdrop-blur-sm p-6 rounded-[2rem] border border-teal-200/30 group-hover:from-white group-hover:to-teal-50 transition-all duration-500 shadow-sm shadow-teal-500/5 ring-1 ring-teal-200/50 shadow-[0_0_15px_rgba(20,184,166,0.1)]">
                                        <p className="text-[9px] font-black text-teal-600 uppercase tracking-[0.2em] mb-2">Recovery Pct</p>
                                        <p className="text-4xl font-black text-teal-600 italic tracking-tighter">{Math.round(patient.recovery_pct)}<span className="text-sm ml-1 opacity-50">%</span></p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-8 border-t border-slate-100/60 relative z-10">
                                    <div className="flex items-center gap-4 bg-slate-50/80 px-4 py-2 rounded-full border border-slate-100/50">
                                        <Activity className="w-4 h-4 text-emerald-500" />
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">{patient.pain_trend} Pain Trend</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-teal-600/20 transition-all duration-300">
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}

                    {filteredPatients.length === 0 && (
                        <div className="col-span-full py-20 text-center flex flex-col items-center gap-4 text-slate-400">
                            <AlertTriangle className="w-12 h-12 opacity-20" />
                            <p className="font-black text-[10px] uppercase tracking-widest">No matching patients found in clinical registry.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProviderDashboard;
