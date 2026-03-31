import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BarChart3,
    FileText,
    Settings,
    X,
    LogOut,
    Heart,
    ChevronRight,
    MessageSquare,
    Sparkles
} from 'lucide-react';
import { usePatient } from '../context/PatientContext';
import { useChat } from '../context/ChatContext';

const Sidebar = ({ isOpen, onClose }) => {
    const { patientData, logout } = usePatient();
    const { toggleDoctorChat, toggleAIChat } = useChat();
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Clinical Chat', icon: MessageSquare, type: 'chat-doctor', badge: 'Secure' },
        { name: 'AI Assistant', icon: Sparkles, type: 'chat-ai', badge: 'AI' },
        { name: 'Insights', icon: BarChart3, path: '/insights' },
        { name: 'Reports', icon: FileText, path: '/progress' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    if (!patientData) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[100]"
                    />

                    {/* Sidebar Panel */}
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 bottom-0 w-80 bg-white shadow-2xl z-[101] flex flex-col border-r border-slate-100"
                    >
                        {/* Header */}
                        <div className="p-8 flex items-center justify-between border-b border-slate-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-teal-500 p-2 rounded-xl text-white shadow-lg shadow-teal-500/20">
                                    <Heart className="w-5 h-5 fill-current" />
                                </div>
                                <span className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Move2<span className="text-teal-500">Heal</span></span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
                            {navItems.map((item) => {
                                const isActive = item.path && location.pathname === item.path;
                                const isChat = item.type?.startsWith('chat');
                                
                                const handleClick = () => {
                                    if (isChat) {
                                        if (item.type === 'chat-doctor') toggleDoctorChat(true);
                                        if (item.type === 'chat-ai') toggleAIChat(true);
                                    }
                                    onClose();
                                };

                                const content = (
                                    <>
                                        <div className="flex items-center gap-4">
                                            <item.icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'group-hover:text-slate-900 transition-colors'}`} />
                                            <span className="text-sm font-black tracking-tight uppercase italic">{item.name}</span>
                                        </div>
                                        {item.badge && (
                                            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                                                item.type === 'chat-ai' ? 'bg-teal-50 text-teal-600 border-teal-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                            }`}>
                                                {item.badge}
                                            </span>
                                        )}
                                        {isActive && <ChevronRight className="w-4 h-4 text-teal-500" />}
                                    </>
                                );

                                if (isChat) {
                                    return (
                                        <button
                                            key={item.name}
                                            onClick={handleClick}
                                            className="w-full flex items-center justify-between p-4 rounded-2xl transition-all group text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                        >
                                            {content}
                                        </button>
                                    );
                                }

                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        onClick={onClose}
                                        className={`flex items-center justify-between p-4 rounded-2xl transition-all group ${isActive
                                            ? 'bg-teal-50 text-teal-600 shadow-sm ring-1 ring-teal-100'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                            }`}
                                    >
                                        {content}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Footer Profile */}
                        <div className="p-6 border-t border-slate-50 bg-slate-50/50">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-12 w-12 rounded-2xl border-2 border-teal-500/20 p-0.5 overflow-hidden ring-4 ring-teal-500/5 shadow-sm">
                                    <img
                                        alt={patientData.name || "Patient"}
                                        className="h-full w-full rounded-xl object-cover bg-slate-100"
                                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${patientData.name}`}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-black text-slate-900 truncate uppercase italic">{patientData.name}</p>
                                    <p className="text-[10px] font-black text-slate-400 truncate uppercase tracking-widest">Enterprise Admin</p>
                                </div>
                            </div>
                            <button
                                onClick={logout}
                                className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 text-slate-500 font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-50 hover:text-orange-600 hover:border-orange-100 transition-all shadow-sm group"
                            >
                                <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                Terminate Session
                            </button>
                        </div>

                        {/* Branding / Support */}
                        <div className="p-6 text-center">
                            <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.4em]">v2.4.0 Clinical Shell</p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Sidebar;
