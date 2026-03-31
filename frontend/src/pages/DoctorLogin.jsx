import React, { useState } from 'react';
import { useDoctor } from '../context/DoctorContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, AtSign, ShieldCheck, Activity, Stethoscope } from 'lucide-react';

const DoctorLogin = () => {
    const { login, selectedDoctor } = useDoctor();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/provider');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center p-6 bg-[#FDFEFE] overflow-hidden">
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] bg-teal-50/40 blur-[130px] rounded-full" />
                <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-emerald-50/30 blur-[110px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm flex flex-col items-center relative z-[1]"
            >
                <div className="mb-10 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-[2rem] bg-teal-600 flex items-center justify-center mb-8 shadow-2xl shadow-teal-600/30 ring-8 ring-teal-50">
                        <Stethoscope className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-2 uppercase italic leading-none">Clinical<span className="text-teal-600">Portal</span></h1>
                    <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.4em] mt-3">Advanced Recovery Systems</p>
                </div>

                <div className="w-full bg-white/80 backdrop-blur-2xl rounded-[3.5rem] p-12 border border-slate-200/60 shadow-[0_40px_100px_-20px_rgba(15,23,42,0.12)] ring-1 ring-inset ring-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-400 opacity-50" />
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight italic">Provider Login</h2>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Authorized Personnel Authentication</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Work Email</label>
                            <div className="relative group">
                                <AtSign className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-teal-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="clinician@move2heal.com"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-14 py-5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm text-slate-900 placeholder:text-slate-300 font-bold focus:bg-white"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Keycode</label>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-teal-600 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-14 py-5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm text-slate-900 placeholder:text-slate-300 font-bold focus:bg-white"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="bg-teal-600 hover:bg-teal-700 text-white w-full py-6 rounded-[1.75rem] text-xs font-black uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(13,148,136,0.3)] transition-all italic mt-4"
                        >
                            Establish Session
                        </motion.button>
                    </form>
                </div>

                <p className="mt-10 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    New Provider? <Link to="/doctor/register" className="text-teal-600 font-black hover:text-teal-500 transition-colors ml-1">Register Clinic</Link>
                </p>
                <Link to="/login" className="mt-4 text-[10px] font-black text-teal-600 uppercase tracking-widest hover:text-teal-500 transition-colors">
                    Switch to Patient Login
                </Link>
            </motion.div>
        </div>
    );
};

export default DoctorLogin;
