import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, MessageCircle, AlertCircle } from 'lucide-react';
import { api } from '../api/api';
import { usePatient } from '../context/PatientContext';
import { useChat } from '../context/ChatContext';

const DoctorChatOverlay = () => {
    const { patientData } = usePatient();
    const { isDoctorChatOpen: isOpen, toggleDoctorChat: setIsOpen } = useChat();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (isOpen && patientData?.id) {
            fetchMessages();
        }
    }, [isOpen, patientData?.id]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const fetchMessages = async () => {
        try {
            const response = await api.getDoctorMessages(patientData.id);
            setMessages(response.data);
        } catch (error) {
            console.error("Failed to fetch messages:", error);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || !patientData?.id) return;

        const originalInput = input;
        setInput('');
        setLoading(true);

        try {
            await api.sendMessageToDoctor({
                patient_id: patientData.id,
                content: originalInput,
                sender_role: 'patient'
            });
            await fetchMessages();
        } catch (error) {
            console.error("Failed to send message:", error);
            setInput(originalInput);
        } finally {
            setLoading(false);
        }
    };

    if (!patientData) return null;

    return (
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="mb-6 w-[380px] h-[550px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 bg-orange-500 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-xl">
                                    <User className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black tracking-tight text-sm uppercase">Message Doctor</h3>
                                    <span className="text-[8px] font-black tracking-widest uppercase opacity-80">Direct Clinical Secure Chat</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-2 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Info Banner */}
                        <div className="bg-orange-50 px-6 py-3 border-b border-orange-100 flex items-center gap-3">
                            <AlertCircle className="w-4 h-4 text-orange-600 shrink-0" />
                            <p className="text-[9px] font-bold text-orange-800 leading-tight uppercase">
                                This chat is for routine questions. In case of medical emergency, please call local emergency services immediately.
                            </p>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                            {messages.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
                                    <MessageSquare className="w-12 h-12 mb-4" />
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">No messages yet. Start the conversation with your provider.</p>
                                </div>
                            ) : (
                                messages.map((m, i) => (
                                    <div key={i} className={`flex ${m.sender_role === 'doctor' ? 'justify-start' : 'justify-end'}`}>
                                        <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-bold leading-relaxed ${
                                            m.sender_role === 'doctor' 
                                                ? 'bg-slate-50 text-slate-700 rounded-bl-none' 
                                                : 'bg-orange-500 text-white rounded-br-none shadow-lg shadow-orange-500/20'
                                        }`}>
                                            {m.content}
                                            <div className={`text-[8px] mt-2 opacity-60 ${m.sender_role === 'doctor' ? 'text-slate-400' : 'text-orange-100'}`}>
                                                {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3">
                            <input 
                                type="text"
                                placeholder="Write to your doctor..."
                                className="flex-1 bg-white border border-slate-200 rounded-2xl px-5 py-3 text-xs font-bold text-slate-900 outline-none focus:ring-2 ring-orange-500/20 transition-all shadow-sm"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                disabled={loading}
                            />
                            <button 
                                onClick={handleSend}
                                disabled={loading || !input.trim()}
                                className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform disabled:opacity-50"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${
                    isOpen ? 'bg-slate-900 text-white ring-8 ring-slate-100' : 'bg-orange-500 text-white ring-8 ring-orange-500/10'
                }`}
            >
                {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
            </motion.button>
        </div>
    );
};

export default DoctorChatOverlay;
