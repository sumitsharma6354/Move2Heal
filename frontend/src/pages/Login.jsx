import React, { useState } from 'react';
import { usePatient } from '../context/PatientContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, AtSign, AtSign as MailIcon, ShieldPlus, Target, Activity } from 'lucide-react';

const Login = () => {
    const { login, logout, selectedPatientId } = usePatient();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const isLoggingIn = React.useRef(false);

    React.useEffect(() => {
        if (selectedPatientId && !isLoggingIn.current) {
            logout();
        }
    }, [selectedPatientId, logout]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            isLoggingIn.current = true;
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center p-6 bg-[#f8fafc] overflow-hidden">
            {/* Mesh Background Blobs - Isolated to z-[-1] */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="mesh-blob bg-teal-400/10 top-[-100px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
                <div className="mesh-blob bg-orange-400/5 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-5s' }} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm flex flex-col items-center relative z-[1]"
            >
                {/* Logo Section */}
                <div className="mb-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center mb-6 shadow-xl shadow-teal-500/20">
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 uppercase">Move<span className="text-teal-500">2Heal</span></h1>
                    <p className="text-teal-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Precision Intelligence</p>
                </div>

                {/* Login Card - Premium Light Glass */}
                <div className="w-full bg-white/70 backdrop-blur-xl rounded-[3rem] p-10 border border-slate-200/50 shadow-2xl shadow-slate-200/40">
                    <div className="mb-10 text-center md:text-left">
                        <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">Welcome Back</h2>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Sign in to your clinical account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Email Field */}
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
                            <div className="relative group">
                                <AtSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="name@clinic.com"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-4 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm text-slate-900 placeholder:text-slate-400 font-bold"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Password</label>
                                <button type="button" className="text-[10px] font-black text-teal-600 hover:text-teal-500 transition-colors uppercase tracking-widest">Forgot Access?</button>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-4 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm text-slate-900 placeholder:text-slate-400 font-bold"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Login Button */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="btn-premium-orange w-full py-5 text-sm font-black uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20"
                        >
                            Log In
                        </motion.button>

                        {/* Social Logins */}
                        <div className="flex gap-4 pt-2">
                            <button type="button" className="flex-1 flex items-center justify-center gap-3 py-4 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all text-[10px] font-black text-slate-600 uppercase tracking-widest shadow-sm">
                                <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" className="w-4 h-4" alt="Google" />
                                Google
                            </button>
                            <button type="button" className="flex-1 flex items-center justify-center gap-3 py-4 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all text-[10px] font-black text-slate-600 uppercase tracking-widest shadow-sm">
                                <svg className="w-4 h-4 fill-slate-900" viewBox="0 0 24 24">
                                    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2.001-.156-3.313.929-3.903.929zm.429-2.208c.831-1.013 1.39-2.415 1.234-3.818-1.208.052-2.675.805-3.533 1.818-.766.896-1.428 2.338-1.247 3.714 1.351.104 2.714-.701 3.546-1.714z" />
                                </svg>
                                Apple
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-10 flex flex-col items-center gap-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        Don't have clinical access? <Link to="/register" className="text-teal-600 font-black hover:text-teal-500 transition-colors ml-1">Request Account</Link>
                    </p>
                    <Link to="/doctor/login" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-teal-600 transition-colors">
                        Are you a medical professional? <span className="text-teal-600">Provider Login</span>
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
