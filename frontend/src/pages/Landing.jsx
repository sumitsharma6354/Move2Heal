import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Heart,
    Sparkles,
    TrendingUp,
    Zap,
    ShieldCheck,
    Activity,
    ChevronRight,
    PlayCircle,
    CheckCircle2
} from 'lucide-react';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const Landing = () => {
    return (
        <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-[#f8fafc] selection:bg-teal-500/20">
            {/* Ambient Background Blobs - Softened for light mode */}
            <div className="mesh-blob bg-teal-400/10 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
            <div className="mesh-blob bg-orange-400/5 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-3s' }} />

            {/* Premium Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="sticky top-0 z-[100] w-full px-6 py-4"
            >
                <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl rounded-[2rem] border border-slate-200/50 px-8 py-4 flex justify-between items-center shadow-xl shadow-slate-200/40">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                            <Heart className="w-6 h-6 fill-current" />
                        </div>
                        <span className="text-xl font-black text-slate-900 uppercase tracking-tighter">Move2<span className="text-teal-500">Heal</span></span>
                    </div>

                    <nav className="hidden lg:flex items-center gap-10 font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        <a
                            onClick={() => document.getElementById('protocols')?.scrollIntoView({ behavior: 'smooth' })}
                            className="hover:text-teal-600 transition-colors cursor-pointer"
                        >
                            Protocol
                        </a>
                        <a
                            onClick={() => document.getElementById('clinical-intelligence')?.scrollIntoView({ behavior: 'smooth' })}
                            className="hover:text-teal-600 transition-colors cursor-pointer"
                        >
                            Clinical Intelligence
                        </a>
                        <a
                            onClick={() => document.getElementById('network')?.scrollIntoView({ behavior: 'smooth' })}
                            className="hover:text-teal-600 transition-colors cursor-pointer"
                        >
                            Network
                        </a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link to="/doctor/login" className="text-[10px] font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-600 px-4 transition-colors border-r border-slate-200">Provider Access</Link>
                        <Link to="/login" className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 px-4 transition-colors">Log In</Link>
                        <Link to="/register" className="btn-premium-orange px-6 py-3 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-500/20">
                            Get Started
                        </Link>
                    </div>
                </div>
            </motion.header>

            <main className="relative z-10 flex-1">
                {/* Hero Section */}
                <section className="pt-20 pb-40">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                            className="text-center max-w-5xl mx-auto mb-24"
                        >
                            <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-teal-50 border border-teal-100/50 text-teal-600 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                                <Sparkles className="w-4 h-4 animate-pulse" />
                                Next-Gen Clinical Intelligence
                            </motion.div>

                            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9] mb-10">
                                Personalized <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600">Recovery.</span>
                            </motion.h1>

                            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-slate-600 mb-14 leading-relaxed max-w-2xl mx-auto font-bold tracking-tight">
                                ML-driven rehab protocols designed for surgical precision outcomes. Automate monitoring and deliver elite care at scale.
                            </motion.p>

                            <motion.div variants={fadeInUp} className="flex justify-center">
                                <Link to="/register" className="w-full sm:w-auto btn-premium-orange px-16 py-7 text-sm font-black uppercase tracking-[0.2em] shadow-2xl shadow-orange-500/40 transform hover:scale-105 transition-transform">
                                    Start Clinical Trial
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* Interactive Mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.1 }}
                            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="relative mx-auto max-w-6xl group"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-orange-400 rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
                            <div className="relative bg-white rounded-[3rem] p-4 border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-transparent pointer-events-none"></div>
                                <div className="rounded-[2.5rem] overflow-hidden bg-slate-50 aspect-[16/9] shadow-inner relative">
                                    <img
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s] opacity-20"
                                        alt="Modern medical analytics dashboard"
                                        src="https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=2070"
                                    />

                                    {/* Grid Overlay Filler */}
                                    <div className="absolute inset-0 z-0 opacity-[0.03]"
                                        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}
                                    />

                                    {/* Animated Waveform Background Filler */}
                                    <div className="absolute inset-x-0 bottom-20 z-0 px-20 opacity-[0.07]">
                                        <svg viewBox="0 0 1000 200" className="w-full h-40">
                                            <motion.path
                                                d="M0 100 Q 50 20 100 100 T 200 100 T 300 100 T 400 100 T 500 100 T 600 100 T 700 100 T 800 100 T 900 100 T 1000 100"
                                                fill="transparent"
                                                stroke="#0d9488"
                                                strokeWidth="2"
                                                initial={{ pathLength: 0, opacity: 0 }}
                                                animate={{
                                                    pathLength: 1,
                                                    opacity: 1,
                                                    d: [
                                                        "M0 100 Q 50 20 100 100 T 200 100 T 300 100 T 400 100 T 500 100 T 600 100 T 700 100 T 800 100 T 900 100 T 1000 100",
                                                        "M0 100 Q 50 180 100 100 T 200 100 T 300 100 T 400 100 T 500 100 T 600 100 T 700 100 T 800 100 T 900 100 T 1000 100",
                                                        "M0 100 Q 50 20 100 100 T 200 100 T 300 100 T 400 100 T 500 100 T 600 100 T 700 100 T 800 100 T 900 100 T 1000 100"
                                                    ]
                                                }}
                                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                            />
                                        </svg>
                                    </div>

                                    {/* Neural Intelligence Map Filler - Extreme Scale & Sharpness */}
                                    <div className="absolute inset-x-0 inset-y-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.45]">
                                        <svg viewBox="0 0 400 400" className="w-[800px] h-[800px]">
                                            <defs>
                                                <radialGradient id="nodeGradient" cx="50%" cy="50%" r="50%">
                                                    <stop offset="0%" stopColor="#2dd4bf" />
                                                    <stop offset="100%" stopColor="#0d9488" />
                                                </radialGradient>
                                                <radialGradient id="nodeGradientOrange" cx="50%" cy="50%" r="50%">
                                                    <stop offset="0%" stopColor="#fb923c" />
                                                    <stop offset="100%" stopColor="#ea580c" />
                                                </radialGradient>
                                            </defs>
                                            <motion.g
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
                                            >
                                                {[...Array(12)].map((_, i) => {
                                                    const isOrange = i % 3 === 0;
                                                    return (
                                                        <React.Fragment key={i}>
                                                            <motion.circle
                                                                cx={200 + 140 * Math.cos((i * Math.PI) / 6)}
                                                                cy={200 + 140 * Math.sin((i * Math.PI) / 6)}
                                                                r="6"
                                                                fill={isOrange ? "url(#nodeGradientOrange)" : "url(#nodeGradient)"}
                                                                style={{ filter: "drop-shadow(0 0 8px rgba(45, 212, 191, 0.6))" }}
                                                                animate={{
                                                                    scale: [1, 1.4, 1],
                                                                    opacity: [0.7, 1, 0.7]
                                                                }}
                                                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                                                            />
                                                            <line
                                                                x1="200"
                                                                y1="200"
                                                                x2={200 + 140 * Math.cos((i * Math.PI) / 6)}
                                                                y2={200 + 140 * Math.sin((i * Math.PI) / 6)}
                                                                stroke={isOrange ? "#ea580c" : "#0d9488"}
                                                                strokeWidth="2.5"
                                                                strokeDasharray="6 6"
                                                                opacity="0.8"
                                                            />
                                                        </React.Fragment>
                                                    );
                                                })}
                                                <circle cx="200" cy="200" r="10" fill="#0d9488" style={{ filter: "drop-shadow(0 0 12px #0d9488)" }} />
                                            </motion.g>
                                        </svg>
                                    </div>

                                    {/* Growth Chart Filler - Extreme Visibility Multi-Color */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80%] opacity-[0.7] z-0 px-10">
                                        <svg viewBox="0 0 200 100" className="w-full h-full preserve-3d">
                                            <defs>
                                                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#0d9488" />
                                                    <stop offset="50%" stopColor="#2dd4bf" />
                                                    <stop offset="100%" stopColor="#f97316" />
                                                </linearGradient>
                                                <linearGradient id="chartFill" x1="0%" y1="0%" x2="0%" y2="100%">
                                                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0.6" />
                                                    <stop offset="100%" stopColor="transparent" />
                                                </linearGradient>
                                            </defs>
                                            <motion.path
                                                d="M0 80 L20 60 L40 65 L60 40 L80 45 L100 20 L120 25 L140 5 L160 10 L180 0 L200 5"
                                                fill="transparent"
                                                stroke="url(#chartGradient)"
                                                strokeWidth="10"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                style={{ filter: "drop-shadow(0 0 15px rgba(45, 212, 191, 0.5))" }}
                                                initial={{ pathLength: 0 }}
                                                animate={{
                                                    pathLength: 1,
                                                    stroke: ["#0d9488", "#f97316", "#0d9488"]
                                                }}
                                                transition={{
                                                    pathLength: { duration: 4, repeat: Infinity },
                                                    stroke: { duration: 6, repeat: Infinity }
                                                }}
                                            />
                                            <motion.path
                                                d="M0 80 L20 60 L40 65 L60 40 L80 45 L100 20 L120 25 L140 5 L160 10 L180 0 L200 5 V100 H0 Z"
                                                fill="url(#chartFill)"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                                            />
                                        </svg>
                                    </div>

                                    {/* Floating Professional UI Elements */}
                                    <motion.div
                                        animate={{ y: [0, -15, 0] }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                        className="absolute top-10 left-10 p-6 bg-white/90 backdrop-blur-2xl rounded-3xl border border-white shadow-2xl z-20"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                                                <TrendingUp className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Recovery Index</p>
                                                <p className="text-xl font-black text-slate-900">+24% Accuracy</p>
                                            </div>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        animate={{ y: [0, 15, 0] }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                        className="absolute bottom-10 right-10 p-6 bg-slate-900/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl z-20"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                                                <Activity className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Neural Sync</p>
                                                <p className="text-xl font-black text-white">Active Feed</p>
                                            </div>
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        animate={{ x: [0, 10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                        className="absolute top-1/2 -right-4 -translate-y-1/2 p-4 bg-teal-500 rounded-2xl text-white shadow-xl z-30"
                                    >
                                        <Sparkles className="w-6 h-6" />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="clinical-intelligence" className="py-40 relative bg-white/50">
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.3 }}
                            variants={fadeInUp}
                            className="text-center max-w-3xl mx-auto mb-32"
                        >
                            <p className="text-teal-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Core Infrastructure</p>
                            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 italic">Advanced Care Protocols</h2>
                            <p className="text-xl text-slate-600 font-bold tracking-tight">Our neural network platform combines orthopedic expertise with deep learning to revolutionize the therapy journey.</p>
                        </motion.div>

                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8"
                        >
                            {[
                                {
                                    title: "Neural Tracking",
                                    desc: "Real-time monitoring with integrated biometric synthesis and computer vision motion analysis.",
                                    icon: <Activity className="w-8 h-8" />,
                                    variant: slideInLeft
                                },
                                {
                                    title: "Adaptive Logic",
                                    desc: "Dynamic exercise protocols that evolve based on performance heatmaps and biological feedback.",
                                    icon: <Zap className="w-8 h-8" />,
                                    variant: fadeInUp
                                },
                                {
                                    title: "Predictive Care",
                                    desc: "Data-driven modeling identifies plateaus before they occur, ensuring 3x faster outcomes.",
                                    icon: <Sparkles className="w-8 h-8" />,
                                    variant: slideInRight
                                }
                            ].map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={feature.variant}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/30 hover:shadow-2xl hover:shadow-teal-500/10 transition-all group"
                                >
                                    <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-500 mb-8 group-hover:scale-110 transition-transform shadow-sm ring-1 ring-teal-100">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-4 uppercase">{feature.title}</h3>
                                    <p className="text-slate-500 font-bold tracking-tight leading-relaxed">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Protocol Intelligence Gallery - NEW SECTION */}
                <section id="protocols" className="py-40 bg-slate-50/50 relative overflow-hidden">
                    <div className="mesh-blob bg-teal-400/5 top-0 right-0 w-[400px] h-[400px] blur-[100px]" />
                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.3 }}
                            variants={fadeInUp}
                            className="text-center max-w-3xl mx-auto mb-32"
                        >
                            <p className="text-orange-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Precision Engineering</p>
                            <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 italic">Protocol Intelligence.</h2>
                            <p className="text-xl text-slate-600 font-bold tracking-tight">Access medical-grade rehabilitation tracks designed for specific orthopedic outcomes.</p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {[
                                {
                                    title: "ACL Reconstruction",
                                    icon: <Activity className="w-6 h-6" />,
                                    phases: ["Bio-Mechanical Prep", "Strength Hypertrophy", "Power & Agility"],
                                    stats: "98.4% Return to Play"
                                },
                                {
                                    title: "Total Knee replacement",
                                    icon: <TrendingUp className="w-6 h-6" />,
                                    phases: ["Range of Motion", "Weight Bearing", "Gait Optimization"],
                                    stats: "3x Faster Mobility"
                                },
                                {
                                    title: "Spine Microdiscectomy",
                                    icon: <ShieldCheck className="w-6 h-6" />,
                                    phases: ["Core Stabilization", "Neural Glide", "Dynamic Load"],
                                    stats: "Minimized Scarring"
                                }
                            ].map((protocol, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: false }}
                                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                                    whileHover={{ y: -15, scale: 1.02 }}
                                    className="bg-white/80 backdrop-blur-xl border border-slate-200 p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 group"
                                >
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-500/20 group-hover:rotate-6 transition-transform">
                                            {protocol.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight leading-none italic">{protocol.title}</h3>
                                            <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest mt-2">{protocol.stats}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        {protocol.phases.map((phase, pIdx) => (
                                            <div key={pIdx} className="relative">
                                                <div className="flex items-center gap-4 mb-2">
                                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                                                        {pIdx + 1}
                                                    </div>
                                                    <p className="text-xs font-black text-slate-600 uppercase tracking-widest group-hover:text-teal-600 transition-colors">{phase}</p>
                                                </div>
                                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: "100%" }}
                                                        transition={{ duration: 1.5, delay: 0.5 + (pIdx * 0.3) }}
                                                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-400"
                                                    />
                                                </div>
                                                {pIdx < protocol.phases.length - 1 && (
                                                    <div className="absolute left-3 top-6 w-0.5 h-6 bg-slate-100" />
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    <button className="w-full mt-10 py-5 rounded-2xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-teal-600 transition-colors shadow-lg shadow-slate-900/10 hover:shadow-teal-500/20">
                                        View Full Protocol
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonial Section - ID'd as Network */}
                <section id="network" className="py-40 px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="max-w-6xl mx-auto bg-teal-50/50 rounded-[4rem] p-16 md:p-32 border border-teal-100 shadow-sm relative overflow-hidden text-center"
                    >
                        <div className="absolute top-0 right-10 p-10 opacity-[0.03] pointer-events-none">
                            <ShieldCheck className="w-64 h-64 text-teal-500" />
                        </div>

                        <p className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-16 relative z-10 italic">
                            "Move2<span className="text-teal-500">Heal</span> has fundamentally shifted our post-op recovery timeline. The precision of the ML models is clinical-grade."
                        </p>

                        <div className="flex flex-col items-center gap-6">
                            <div className="w-24 h-24 rounded-[2rem] border-4 border-white overflow-hidden shadow-2xl ring-4 ring-teal-500/5">
                                <img
                                    className="w-full h-full object-cover"
                                    alt="Professional surgeon portrait"
                                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200"
                                />
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Dr. Elias Vance</h4>
                                <p className="text-teal-600 font-black text-[10px] uppercase tracking-[0.3em]">Chief of Sports Medicine, Nexus Health</p>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* Professional Section - NEW */}
                <section className="py-20 px-6 bg-slate-900 overflow-hidden relative">
                    <div className="mesh-blob bg-indigo-500/10 top-[-100px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
                        <div className="flex-1 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[8px] font-black uppercase tracking-widest">
                                Professional Network
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic">Designed for <span className="text-indigo-400">Providers.</span></h2>
                            <p className="text-slate-400 font-bold text-lg leading-relaxed">Access the clinical portal to manage patient recovery paths, monitor pain trends, and deploy AI-driven protocols across your surgical registry.</p>
                            <div className="flex items-center gap-6 pt-4">
                                <Link to="/doctor/login" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20">
                                    Provider Login
                                </Link>
                                <Link to="/doctor/register" className="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">
                                    Register Your Clinic
                                </Link>
                            </div>
                        </div>
                        <div className="flex-1 w-full md:w-auto">
                            <div className="bg-white/5 backdrop-blur-3xl rounded-[3rem] p-8 border border-white/10 shadow-2xl">
                                <div className="space-y-6">
                                    {[
                                        { label: "Patient Privacy", value: "HIPAA Compliant" },
                                        { label: "ML Accuracy", value: "94.2% Predictive" },
                                        { label: "Clinic Scale", value: "800+ Active" }
                                    ].map((stat, i) => (
                                        <div key={i} className="flex justify-between items-center py-4 border-b border-white/5">
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</span>
                                            <span className="text-sm font-black text-white italic">{stat.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="py-40 px-6">
                    <motion.div
                        whileInView={{ scale: [0.95, 1], opacity: [0, 1] }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="max-w-7xl mx-auto bg-gradient-to-br from-teal-500 to-emerald-600 rounded-[4rem] p-20 md:p-32 overflow-hidden relative shadow-[0_40px_100px_rgba(20,184,166,0.2)]"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-10"></div>
                        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.85] mb-12">
                                Scale <br /> High-Performance Care.
                            </h2>
                            <p className="text-xl md:text-2xl text-white/80 font-black tracking-tight mb-16 uppercase">
                                Join 800+ Clinics Optimizing Human Recovery.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center gap-8">
                                <Link to="/register" className="w-full sm:w-auto bg-[#0f172a] text-white text-sm font-black uppercase tracking-[0.3em] px-16 py-7 rounded-[2rem] hover:scale-105 transition-transform shadow-2xl">
                                    Initialize Setup
                                </Link>
                                <button
                                    onClick={() => document.getElementById('protocols')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="flex items-center gap-3 text-white font-black uppercase tracking-[0.2em] text-sm group"
                                >
                                    Review Protocols <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </section>
            </main>

            {/* Light Footer */}
            <footer className="bg-white border-t border-slate-100 pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
                        <div className="col-span-1 md:col-span-1 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white">
                                    <Heart className="w-6 h-6 fill-current" />
                                </div>
                                <span className="text-xl font-black text-slate-900 tracking-tighter">MOVE2<span className="text-teal-500">HEAL</span></span>
                            </div>
                            <p className="text-slate-500 font-bold tracking-tight leading-relaxed uppercase text-xs">
                                The industry standard for AI-driven post-orthopedic rehabilitation. Medical grade. Human optimized.
                            </p>
                        </div>

                        {['Protocol', 'Clinical', 'Company'].map((title, i) => (
                            <div key={i} className="space-y-8">
                                <h5 className="text-slate-400 font-black text-[10px] uppercase tracking-[0.4em]">{title}</h5>
                                <ul className="space-y-4">
                                    {['Dashboard', 'Analytics', 'Network'].map((item, j) => (
                                        <li key={j}><a className="text-slate-600 hover:text-teal-600 font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer">{item}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-10">
                        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">© 2026 MOVE2HEAL CLINICAL SYSTEMS. ALL RIGHTS RESERVED.</p>
                        <div className="flex gap-10 font-black text-[8px] uppercase tracking-[0.3em] text-slate-400">
                            <a className="hover:text-slate-900 transition-colors cursor-pointer">HIPAA COMPLIANT</a>
                            <a className="hover:text-slate-900 transition-colors cursor-pointer">TERMS</a>
                            <a className="hover:text-slate-900 transition-colors cursor-pointer">PRIVACY</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
