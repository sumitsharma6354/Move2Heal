import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, MessageCircle } from 'lucide-react';
import { api } from '../api/api';
import { usePatient } from '../context/PatientContext';
import { useChat } from '../context/ChatContext';

const AIChatOverlay = () => {
    const { patientData } = usePatient();
    const { isAIChatOpen: isOpen, toggleAIChat: setIsOpen } = useChat();
    const [messages, setMessages] = useState([
        { role: 'ai', content: "Hello! I'm your Move2Heal assistant. How can I help with your recovery protocol today?" }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const response = await api.askAIChat({
                patient_id: patientData.id,
                message: input
            });
            setMessages(prev => [...prev, { role: 'ai', content: response.data.reply }]);
        } catch (error) {
            console.error("Chat failed:", error);
            setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting to the clinical matrix. Please try again in a moment." }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!patientData) return null;

    return (
        <div className="fixed bottom-8 right-28 z-[100] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="mb-6 w-[380px] h-[550px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 bg-teal-500 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/20 p-2 rounded-xl">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black tracking-tight text-sm uppercase">Ask Move2Heal</h3>
                                    <span className="text-[8px] font-black tracking-widest uppercase opacity-80">AI Clinical Assistant</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-2 rounded-xl transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-bold leading-relaxed ${
                                        m.role === 'ai' 
                                            ? 'bg-slate-50 text-slate-700 rounded-bl-none' 
                                            : 'bg-teal-500 text-white rounded-br-none shadow-lg shadow-teal-500/20'
                                    }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-50 p-4 rounded-2xl rounded-bl-none">
                                        <div className="flex gap-1">
                                            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                                            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                                            <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-3">
                            <input 
                                type="text"
                                placeholder="Write a message..."
                                className="flex-1 bg-white border border-slate-200 rounded-2xl px-5 py-3 text-xs font-bold text-slate-900 outline-none focus:ring-2 ring-teal-500/20 transition-all"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button 
                                onClick={handleSend}
                                className="bg-teal-500 text-white p-3 rounded-2xl shadow-lg shadow-teal-500/20 hover:scale-105 transition-transform"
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
                    isOpen ? 'bg-slate-900 text-white ring-8 ring-slate-100' : 'bg-teal-500 text-white ring-8 ring-teal-500/10'
                }`}
            >
                {isOpen ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] font-black text-white border-2 border-white animate-pulse">
                        1
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default AIChatOverlay;
