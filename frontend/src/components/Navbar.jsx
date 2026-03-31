import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePatient } from '../context/PatientContext';
import { motion } from 'framer-motion';
import { LogOut, LayoutDashboard, Activity, Heart } from 'lucide-react';

const Navbar = () => {
    const { logoutPatient } = usePatient();
    const navigate = useNavigate();

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
            <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl rounded-[2rem] border border-slate-200/50 px-10 py-5 flex justify-between items-center shadow-2xl shadow-slate-200/40">
                <Link to="/dashboard" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-500/30 group-hover:scale-110 transition-all border-2 border-teal-400">
                        <Heart className="w-7 h-7 fill-current" />
                    </div>
                    <span className="text-2xl font-black text-slate-900 uppercase tracking-tighter italic">Move2<span className="text-teal-500">Heal</span></span>
                </Link>

                <div className="flex gap-10 items-center font-black text-[10px] uppercase tracking-[0.3em] italic">
                    <Link to="/dashboard" className="flex items-center gap-3 text-slate-500 hover:text-teal-600 transition-all group">
                        <LayoutDashboard className="w-4 h-4 group-hover:text-teal-500" />
                        Protocol
                    </Link>
                    <Link to="/progress" className="flex items-center gap-3 text-slate-500 hover:text-teal-600 transition-all group">
                        <Activity className="w-4 h-4 group-hover:text-teal-500" />
                        Analysis
                    </Link>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={logoutPatient}
                        className="flex items-center gap-3 text-orange-600 hover:text-orange-500 transition-colors bg-orange-50 px-6 py-2 rounded-2xl border border-orange-100 shadow-sm"
                    >
                        <LogOut className="w-4 h-4" />
                        Terminate
                    </motion.button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
