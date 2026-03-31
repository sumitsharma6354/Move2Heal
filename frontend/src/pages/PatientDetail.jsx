import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Activity, ChevronLeft, Calendar, User, 
    Stethoscope, TrendingUp, AlertCircle, Save,
    Plus, Trash2, Edit3, CheckCircle2, Info,
    Send, MessageSquare, UserCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { toast } from 'react-hot-toast';
import { useDoctor } from '../context/DoctorContext';

const PatientDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { selectedDoctor } = useDoctor();
    
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    
    // Editor State
    const [editMode, setEditMode] = useState(false);
    const [modifiedPlan, setModifiedPlan] = useState(null);
    
    // Chat State
    const [messages, setMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [sendingMsg, setSendingMsg] = useState(false);

    useEffect(() => {
        if (!selectedDoctor) {
            navigate('/doctor/login');
            return;
        }
        fetchDetail();
    }, [id, selectedDoctor, navigate]);

    const fetchDetail = async () => {
        try {
            const response = await api.getPatientClinicalDetail(id);
            setData(response.data);
            setModifiedPlan(JSON.parse(JSON.stringify(response.data.current_plan)));
        } catch (error) {
            console.error("Clinical retrieval error:", error);
            toast.error("Failed to load patient history.");
        } finally {
            setLoading(false);
        }
    };

    const fetchMessages = async () => {
        try {
            const response = await api.getDoctorMessages(id);
            setMessages(response.data);
        } catch (error) {
            console.error("Failed to fetch messages:", error);
        }
    };

    const handleSendMessage = async () => {
        if (!chatInput.trim() || sendingMsg) return;
        setSendingMsg(true);
        try {
            await api.sendMessageToDoctor({
                patient_id: parseInt(id),
                content: chatInput,
                sender_role: 'doctor'
            });
            setChatInput('');
            fetchMessages();
        } catch (error) {
            toast.error("Failed to send message.");
        } finally {
            setSendingMsg(false);
        }
    };

    useEffect(() => {
        if (id) fetchMessages();
    }, [id]);

    const handleSaveOverride = async () => {
        setSaving(true);
        try {
            await api.overridePatientPlan(id, modifiedPlan.week_number, {
                intensity_level: modifiedPlan.intensity_level,
                weekly_goals: modifiedPlan.weekly_goals,
                exercises: modifiedPlan.exercises,
                precautions: modifiedPlan.precautions,
                physiotherapist_notes: modifiedPlan.physiotherapist_notes
            });
            toast.success("Clinical protocol adjusted successfully.");
            setEditMode(false);
            fetchDetail();
        } catch (error) {
            console.error("Save error:", error);
            toast.error("Failed to persist protocol changes.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-teal-600 rounded-full animate-spin" />
            <p className="font-black text-[10px] uppercase tracking-widest text-slate-400">Retrieving Clinical Data...</p>
        </div>
    );

    if (!data) return <div>Data mismatch or patient not found.</div>;

    const { summary, baseline_stats, history, current_plan, risk_factors } = data;

    const getRecoveryColor = (pct) => {
        if (pct < 30) return 'text-rose-500';
        if (pct < 60) return 'text-amber-500';
        return 'text-teal-600';
    };

    const getPainColor = (score) => {
        if (score > 6) return 'bg-rose-500';
        if (score > 3) return 'bg-amber-400';
        return 'bg-emerald-500';
    };

    const getCompletionColor = (pct) => {
        const val = pct * 100;
        if (val < 50) return 'text-rose-500';
        if (val < 80) return 'text-amber-500';
        return 'text-slate-600';
    };

    return (
        <div className="min-h-screen bg-[#FDFEFE] pb-20 relative overflow-hidden">
            {/* Mesh Gradient Background Accents */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-50/50 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-50/40 blur-[100px] rounded-full pointer-events-none" />
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-40 px-8 py-5 flex items-center justify-between shadow-sm relative z-50">
                <div className="flex items-center gap-8">
                    <button 
                        onClick={() => navigate('/provider')}
                        className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-teal-600 transition-all shadow-xl shadow-slate-200/20 active:scale-95 group"
                    >
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-black text-slate-900 tracking-tighter italic uppercase leading-none">
                                {summary.name}
                            </h1>
                            <span className="text-[10px] font-black px-3 py-1 bg-slate-900/5 text-slate-500 rounded-full tracking-widest uppercase">Clinical ID: #{id}</span>
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">{summary.injury_type} Protocol</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl px-5 py-2.5 flex items-center gap-3 shadow-xl shadow-slate-200/20">
                        <div className={`w-2.5 h-2.5 rounded-full ${summary.risk_level === 'High' ? 'bg-orange-500 animate-pulse shadow-[0_0_12px_rgba(249,115,22,0.5)]' : 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]'}`} />
                        <span className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-700">{summary.risk_level} Risk Profile</span>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 mt-10">
                <AnimatePresence>
                    {risk_factors.length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="mb-10 p-8 bg-orange-500/5 backdrop-blur-xl border border-orange-200/50 rounded-[3rem] flex items-start gap-6 shadow-2xl shadow-orange-500/5 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 -mr-32 -mt-32 rounded-full blur-3xl group-hover:scale-110 transition-transform" />
                            <div className="bg-white p-4 rounded-[1.5rem] text-orange-600 shadow-xl shadow-orange-500/10 border border-orange-100 relative z-10">
                                <AlertCircle className="w-7 h-7" />
                            </div>
                            <div className="relative z-10">
                                <h4 className="font-black text-orange-900 tracking-tighter italic text-xl uppercase mb-2">Automated Clinical Risk Flags</h4>
                                <div className="flex flex-wrap gap-2.5 mt-3">
                                    {risk_factors.map((factor, i) => (
                                        <span key={i} className="px-5 py-2 bg-white/60 backdrop-blur-md border border-orange-200 text-orange-600 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
                                            {factor}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Analytics */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Recovery chart */}
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[3rem] p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden group/chart ring-1 ring-inset ring-white">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 -mr-16 -mt-16 rounded-full blur-3xl group-hover/chart:scale-125 transition-transform" />
                            
                            <div className="flex items-center justify-between mb-12 relative z-10">
                                <div>
                                    <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic uppercase mb-1">Recovery Performance</h3>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Patient Velocity vs Adaptive Projection</p>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="flex items-center gap-3 bg-slate-50 pr-4 pl-3 py-2 rounded-2xl border border-slate-100 shadow-sm">
                                        <div className="w-2.5 h-2.5 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.4)]" />
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Recovery %</span>
                                    </div>
                                    <div className="flex items-center gap-3 bg-slate-50 pr-4 pl-3 py-2 rounded-2xl border border-slate-100 shadow-sm">
                                        <div className="w-2.5 h-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.4)]" />
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Pain Score</span>
                                    </div>
                                </div>
                            </div>

                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={history}>
                                        <defs>
                                            <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.1}/>
                                                <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis 
                                            dataKey="week" 
                                            axisLine={false} 
                                            tickLine={false}
                                            tick={{ fill: '#94a3b8', fontWeight: 800, fontSize: 10 }}
                                            label={{ value: 'Treatment Week', position: 'bottom', offset: 0, fill: '#cbd5e1', fontSize: 9, fontWeight: 900 }}
                                        />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontWeight: 800, fontSize: 10 }} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#fff', borderRadius: '20px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}
                                            labelStyle={{ fontWeight: 900, fontSize: '12px', color: '#0f172a' }}
                                        />
                                        <Area type="monotone" dataKey="ml_predicted_pct" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorRec)" name="Recovery Progress" />
                                        <Line type="monotone" dataKey="pain_score" stroke="#fb923c" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} name="Pain Level" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Recent History Table */}
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[3rem] p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)] ring-1 ring-inset ring-white">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic uppercase">Longitudinal Execution Log</h3>
                                <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                                    <Activity className="w-5 h-5 text-teal-600" />
                                </div>
                            </div>
                            <div className="overflow-hidden">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-left">
                                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">Week</th>
                                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">Recovery %</th>
                                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">Pain (1-10)</th>
                                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">Completion</th>
                                            <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest font-black">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {history.map((h, i) => (
                                            <tr key={i} className="hover:bg-slate-50/50 transition-colors group/row">
                                                <td className="py-4 font-black text-slate-900 italic">Week {h.week}</td>
                                                <td className={`py-4 font-black ${getRecoveryColor(h.ml_predicted_pct)}`}>{Math.round(h.ml_predicted_pct)}%</td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div className={`h-full transition-all duration-500 ${getPainColor(h.pain_score)}`} style={{ width: `${h.pain_score * 10}%` }} />
                                                        </div>
                                                        <span className={`text-[10px] font-black ${h.pain_score > 6 ? 'text-rose-600' : 'text-slate-600'}`}>{h.pain_score}</span>
                                                    </div>
                                                </td>
                                                <td className={`py-4 font-black ${getCompletionColor(h.exercise_completion)} text-[11px]`}>{Math.round(h.exercise_completion * 100)}%</td>
                                                <td className="py-4">
                                                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border transition-all ${
                                                        h.exercise_completion > 0.8 
                                                            ? 'bg-teal-50 text-teal-600 border-teal-100 shadow-sm shadow-teal-500/5' 
                                                            : 'bg-rose-50 text-rose-500 border-rose-100 shadow-sm shadow-rose-500/5'
                                                    }`}>
                                                        {h.exercise_completion > 0.8 ? 'Optimal' : 'Sub-Optimal'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Profile & Protocol Override */}
                    <div className="lg:col-span-4 space-y-8 relative z-10">
                        {/* Profile Info */}
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[3rem] p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)] ring-1 ring-inset ring-white group/profile relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-32 h-32 bg-slate-100 -ml-16 -mt-16 rounded-full blur-3xl pointer-events-none group-hover/profile:scale-110 transition-transform" />
                            <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic uppercase mb-8 relative z-10">Clinical Profile</h3>
                            <div className="grid grid-cols-2 gap-4 relative z-10">
                                <div className="col-span-2 p-6 bg-gradient-to-br from-slate-50 to-slate-200/40 backdrop-blur-sm rounded-[2.25rem] border border-slate-200/50 shadow-sm">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Diagnosis / Injury</p>
                                    <p className="font-black text-slate-900 italic text-xl tracking-tight leading-none h-8 flex items-center">{baseline_stats.injury_type || summary.injury_type}</p>
                                </div>
                                <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 backdrop-blur-sm rounded-[2.25rem] border border-slate-200/40 shadow-sm">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Age / Gender</p>
                                    <p className="font-black text-slate-900 italic text-base tracking-tight">{baseline_stats.age}y / {baseline_stats.gender}</p>
                                </div>
                                <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 backdrop-blur-sm rounded-[2.25rem] border border-slate-200/40 shadow-sm">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Surgery</p>
                                    <p className="font-black text-slate-900 italic text-base tracking-tight">{baseline_stats.surgery_type || 'None'}</p>
                                </div>
                                <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 backdrop-blur-sm rounded-[2.25rem] border border-orange-200/50 shadow-sm shadow-orange-500/5">
                                    <p className="text-[9px] font-black text-orange-400 uppercase tracking-[0.2em] mb-2">Baseline Pain</p>
                                    <p className="font-black text-orange-600 italic text-3xl tracking-tighter">{baseline_stats.baseline_pain}<span className="text-xs ml-1 opacity-50">/10</span></p>
                                </div>
                                <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 backdrop-blur-sm rounded-[2.25rem] border border-teal-200/50 shadow-sm shadow-teal-500/5">
                                    <p className="text-[9px] font-black text-teal-400 uppercase tracking-[0.2em] mb-2">Baseline Mobility</p>
                                    <p className="font-black text-teal-600 italic text-3xl tracking-tighter">{baseline_stats.baseline_mobility}<span className="text-xs ml-1 opacity-50">/10</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Protocol Editor */}
                        <div className="bg-white/90 backdrop-blur-2xl border border-slate-200 rounded-[3rem] p-10 shadow-[0_40px_100px_-20px_rgba(15,23,42,0.08)] relative overflow-hidden group/protocol ring-1 ring-inset ring-white">
                            <div className="absolute top-0 right-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600" />
                            <div className="flex items-center justify-between mb-10">
                                <div>
                                    <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic uppercase leading-tight">Clinical Protocol</h3>
                                    <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] mt-1 italic">Week {current_plan?.week_number} Direct Override</p>
                                </div>
                                <motion.button 
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setEditMode(!editMode)}
                                    className={`p-4 rounded-2xl transition-all shadow-xl ${editMode ? 'bg-orange-500 text-white shadow-orange-500/20 border-orange-400 rotate-90' : 'bg-white border border-slate-200 text-slate-400 hover:text-teal-600 shadow-slate-200/10'}`}
                                >
                                    <Edit3 className="w-5 h-5" />
                                </motion.button>
                            </div>

                            {!editMode ? (
                                <div className="space-y-6">
                                    <div className="p-6 bg-teal-600/5 backdrop-blur-sm rounded-[2.5rem] border border-teal-500/10 shadow-sm relative overflow-hidden group/intensity">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 -mr-12 -mt-12 rounded-full blur-2xl group-hover/intensity:scale-150 transition-transform" />
                                        <p className="text-[9px] font-black text-teal-600 uppercase tracking-[0.2em] mb-2 font-black italic">Prescribed Intensity</p>
                                        <p className="text-2xl font-black text-slate-900 italic tracking-tighter leading-none">{current_plan?.intensity_level}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 ml-2">Protocol Exercises</p>
                                        <div className="space-y-3">
                                            {current_plan?.exercises.map((ex, i) => (
                                                <div key={i} className="flex items-center gap-4 p-4 bg-white/60 backdrop-blur-sm border border-slate-100 rounded-2xl shadow-sm hover:translate-x-1 transition-transform cursor-default group/ex">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)] group-hover/ex:animate-ping" />
                                                    <span className="text-xs font-black text-slate-700 tracking-tight italic uppercase">{ex.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {current_plan?.physiotherapist_notes && (
                                        <div className="p-5 bg-teal-50 rounded-3xl border border-teal-100/50">
                                            <p className="text-[9px] font-black text-teal-600 uppercase mb-2 italic flex items-center gap-2">
                                                <Info className="w-3 h-3" /> Clinical Notes
                                            </p>
                                            <p className="text-xs font-bold text-teal-900 leading-relaxed italic">{current_plan.physiotherapist_notes}</p>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Override Intensity</label>
                                        <select 
                                            value={modifiedPlan.intensity_level}
                                            onChange={(e) => setModifiedPlan({...modifiedPlan, intensity_level: e.target.value})}
                                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-black italic text-sm text-slate-900 focus:bg-white transition-colors"
                                        >
                                            <option>Low</option>
                                            <option>Moderate</option>
                                            <option>High</option>
                                            <option>Recovery Focus</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Clinician Notes</label>
                                        <textarea 
                                            value={modifiedPlan.physiotherapist_notes}
                                            onChange={(e) => setModifiedPlan({...modifiedPlan, physiotherapist_notes: e.target.value})}
                                            placeholder="Add manual overrides or observations..."
                                            className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl font-bold text-xs h-32 outline-none focus:ring-2 ring-teal-500/10 text-slate-900 placeholder:text-slate-300 focus:bg-white transition-colors"
                                        />
                                    </div>

                                    <button 
                                        onClick={handleSaveOverride}
                                        disabled={saving}
                                        className="w-full py-5 bg-teal-600 text-white rounded-[2rem] font-black italic tracking-tight flex items-center justify-center gap-3 shadow-xl shadow-teal-600/20 hover:-translate-y-1 transition-all disabled:opacity-50"
                                    >
                                        {saving ? 'Synchronizing protocol...' : (
                                            <>
                                                <Save className="w-5 h-5" />
                                                Push Clinical Override
                                            </>
                                        )}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Clinical Chat Interface */}
                        <div className="bg-white/90 backdrop-blur-2xl border border-slate-200 rounded-[3rem] p-10 shadow-[0_40px_100px_-20px_rgba(15,23,42,0.08)] relative overflow-hidden group/chat ring-1 ring-inset ring-white">
                            <div className="flex items-center justify-between mb-10">
                                <div>
                                    <h3 className="font-black text-slate-900 tracking-tighter text-2xl italic uppercase leading-tight">Patient Communication</h3>
                                    <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mt-1 italic">Direct Secure Message Line</p>
                                </div>
                                <div className="p-3 bg-orange-50 rounded-2xl">
                                    <MessageSquare className="w-5 h-5 text-orange-500" />
                                </div>
                            </div>

                            <div className="h-[300px] overflow-y-auto mb-6 pr-2 space-y-4 font-bold">
                                {messages.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-300">
                                        <p className="text-[10px] uppercase font-black tracking-widest">No conversation history</p>
                                    </div>
                                ) : (
                                    messages.map((m, i) => (
                                        <div key={i} className={`flex items-start gap-3 ${m.sender_role === 'doctor' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <div className={`shrink-0 p-2 rounded-xl border ${m.sender_role === 'doctor' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-400'}`}>
                                                {m.sender_role === 'doctor' ? <Stethoscope className="w-4 h-4" /> : <UserCircle className="w-4 h-4" />}
                                            </div>
                                            <div className={`flex flex-col ${m.sender_role === 'doctor' ? 'items-end' : 'items-start'}`}>
                                                <div className={`max-w-[100%] p-4 rounded-2xl text-[11px] leading-relaxed shadow-sm border ${
                                                    m.sender_role === 'doctor' 
                                                        ? 'bg-slate-900 text-white border-slate-800 rounded-tr-none' 
                                                        : 'bg-white text-slate-700 border-slate-200 rounded-tl-none'
                                                }`}>
                                                    {m.content}
                                                </div>
                                                <span className="text-[8px] mt-1.5 text-slate-400 uppercase tracking-widest font-black px-1">
                                                    {m.sender_role === 'doctor' ? 'You' : 'Patient'} • {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="relative">
                                <input 
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Reply to patient..."
                                    className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 outline-none focus:ring-2 ring-orange-500/10 focus:bg-white transition-all"
                                />
                                <button 
                                    onClick={handleSendMessage}
                                    className="absolute right-2 top-2 p-2.5 bg-slate-900 text-white rounded-xl hover:scale-110 active:scale-90 transition-all shadow-lg shadow-black/20"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDetail;
