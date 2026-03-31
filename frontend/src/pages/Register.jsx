import React, { useState } from 'react';
import { usePatient } from '../context/PatientContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User,
    AtSign,
    Lock,
    Calendar,
    Stethoscope,
    FileText,
    Activity,
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    ShieldCheck,
    Thermometer,
    Compass
} from 'lucide-react';

const Register = () => {
    const { registerNewPatient, logout, selectedPatientId } = usePatient();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [registrationLoading, setRegistrationLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', password: '',
        incident_date: '', surgeon_name: '', injury_description: '',
        baseline_pain: 5, baseline_mobility: 5, injury_type: '',
        surgery_type: '', surgery_date: '',
        age: '', gender: '', existing_conditions: ''
    });

    const isRegistering = React.useRef(false);

    React.useEffect(() => {
        if (selectedPatientId && !isRegistering.current) {
            logout();
        }
    }, [selectedPatientId, logout]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        if (registrationLoading) return;

        // Final password verification
        if (!formData.password || formData.password.trim() === '') {
            setStep(1); // Jump back to step 1
            toast.error('Password is required for account security.');
            return;
        }

        try {
            setRegistrationLoading(true);
            isRegistering.current = true;

            // Clean up the data before sending
            const cleanData = {
                ...formData,
                age: parseInt(formData.age) || 0,
                baseline_pain: parseInt(formData.baseline_pain),
                baseline_mobility: parseInt(formData.baseline_mobility),
                surgery_type: formData.surgery_type || 'None',
                surgery_date: formData.surgery_date === '' ? null : formData.surgery_date,
                incident_date: formData.incident_date === '' ? null : formData.incident_date
            };

            console.log('DEBUG: Sending registration data:', { ...cleanData, password: '***' });
            await registerNewPatient(cleanData);
            navigate('/dashboard');
        } catch (err) {
            const errorDetail = err.response?.data?.detail;
            const errorMsg = typeof errorDetail === 'string' ? errorDetail : (err.message || 'Registration failed');
            console.error('Registration error detail:', errorMsg);
            toast.error(`Error: ${errorMsg}`);
            setRegistrationLoading(false);
            isRegistering.current = false;
        }
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const steps = [
        { title: 'Account Setup', subtitle: 'Phase 01: Onboarding' },
        { title: 'Injury Assessment', subtitle: 'Phase 02: Incident Specs' },
        { title: 'Clinical Evaluation', subtitle: 'Phase 03: Performance' },
        { title: 'Surgical Protocol', subtitle: 'Phase 04: Intervention' },
        { title: 'Final Profile', subtitle: 'Phase 05: Demographics' }
    ];

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center p-6 bg-[#f8fafc] overflow-x-hidden">
            {/* Mesh Background Blobs - Isolated to z-[-1] */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="mesh-blob bg-teal-400/10 top-[-200px] left-[-100px] w-[600px] h-[600px] blur-[120px]" />
                <div className="mesh-blob bg-orange-400/5 bottom-[-100px] right-[-100px] w-[500px] h-[500px] blur-[100px]" style={{ animationDelay: '-5s' }} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl flex flex-col items-center relative z-[1] mt-10 mb-10"
            >
                {/* Logo Section */}
                <div className="mb-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center mb-6 shadow-xl shadow-teal-500/20">
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 uppercase">Join  Move<span className="text-teal-500">2Heal</span></h1>
                    <p className="text-teal-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Precision Recovery Platform</p>
                </div>

                {/* Form Card - Premium Light Glass */}
                <div className="w-full bg-white/70 backdrop-blur-xl rounded-[3rem] p-10 border border-slate-200/50 shadow-2xl shadow-slate-200/40 relative overflow-hidden">
                    {/* Progress Bar Container */}
                    <div className="absolute top-10 right-10 left-10 flex gap-2 h-1.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div
                                key={i}
                                className={`flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-teal-500' : 'bg-slate-200'}`}
                            />
                        ))}
                    </div>

                    <div className="mt-8 mb-10 text-center md:text-left">
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">
                            {steps[step - 1].subtitle}
                        </p>
                        <h2 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tight">
                            {steps[step - 1].title}
                        </h2>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); step === 5 ? handleSubmit() : nextStep(); }} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                                            <input name="name" type="text" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.name} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Clinical Email</label>
                                        <div className="relative group">
                                            <AtSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                                            <input name="email" type="email" required placeholder="name@clinic.com" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.email} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Secure Password</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
                                            <input name="password" type="password" required placeholder="••••••••" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.password} onChange={handleChange} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Date of Incident</label>
                                            <div className="relative group">
                                                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="incident_date" type="date" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.incident_date} onChange={handleChange} />
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Preferred Surgeon</label>
                                            <div className="relative group">
                                                <Stethoscope className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                                <input name="surgeon_name" type="text" placeholder="Dr. Smith" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.surgeon_name} onChange={handleChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Injury Description</label>
                                        <div className="relative group">
                                            <textarea name="injury_description" placeholder="Describe how and when the injury occurred..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900 h-32 resize-none" value={formData.injury_description} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="bg-teal-50/50 p-4 rounded-2xl border border-teal-100 flex gap-4">
                                        <ShieldCheck className="w-5 h-5 text-teal-500 flex-shrink-0" />
                                        <p className="text-[10px] text-teal-700 font-bold leading-relaxed">Your information is encrypted and matches you with the most appropriate recovery protocol.</p>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Primary Condition / Injury Type</label>
                                        <div className="relative group">
                                            <Activity className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input name="injury_type" type="text" required placeholder="e.g. ACL Reconstruction, Hip Replacement" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.injury_type} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Pain Threshold ({formData.baseline_pain}/10)</label>
                                                <Thermometer className="w-4 h-4 text-orange-500" />
                                            </div>
                                            <input name="baseline_pain" type="range" min="1" max="10" className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500" value={formData.baseline_pain} onChange={handleChange} />
                                            <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] px-1 italic">
                                                <span>Minimal Pain</span>
                                                <span>Severe Pain</span>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-1">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Range of Mobility ({formData.baseline_mobility}/10)</label>
                                                <Compass className="w-4 h-4 text-teal-500" />
                                            </div>
                                            <input name="baseline_mobility" type="range" min="1" max="10" className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-500" value={formData.baseline_mobility} onChange={handleChange} />
                                            <div className="flex justify-between text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] px-1 italic">
                                                <span>Restricted</span>
                                                <span>Full Mobility</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Surgical Procedure</label>
                                        <div className="relative group">
                                            <FileText className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input name="surgery_type" type="text" placeholder="e.g. Arthroscopy" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.surgery_type} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Surgery Date (If applicable)</label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input name="surgery_date" type="date" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-12 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.surgery_date} onChange={handleChange} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 5 && (
                                <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Age</label>
                                            <input name="age" type="number" required placeholder="25" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900" value={formData.age} onChange={handleChange} />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Gender</label>
                                            <select name="gender" required className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900 cursor-pointer" value={formData.gender} onChange={handleChange}>
                                                <option value="" disabled hidden>Select...</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Existing Conditions</label>
                                        <textarea name="existing_conditions" placeholder="e.g. Hypertension, Diabetes, none..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-teal-500/5 focus:border-teal-500 transition-all text-sm font-bold text-slate-900 h-24 resize-none" value={formData.existing_conditions} onChange={handleChange} />
                                    </div>
                                    <div className="flex items-center gap-2 px-1">
                                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol validation complete</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex gap-4 pt-4">
                            {step > 1 && (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="button"
                                    onClick={prevStep}
                                    className="flex-1 py-5 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest flex items-center justify-center gap-2"
                                >
                                    <ChevronLeft className="w-4 h-4" /> Back
                                </motion.button>
                            )}
                            <motion.button
                                whileHover={{ scale: registrationLoading ? 1 : 1.02 }}
                                whileTap={{ scale: registrationLoading ? 1 : 0.98 }}
                                type="submit"
                                disabled={registrationLoading}
                                className={`py-5 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 ${step === 1 ? 'w-full' : 'flex-[2]'} btn-premium-orange ${registrationLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {registrationLoading
                                    ? 'Creating Account...'
                                    : (step === 5 ? 'Create Clinical Account' : 'Next Phase')}
                                {!registrationLoading && <ChevronRight className="w-4 h-4 ml-1" />}
                            </motion.button>
                        </div>
                    </form>
                </div>

                {/* Footer */}
                <p className="mt-10 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Authorized access only? <Link to="/login" className="text-teal-600 font-black hover:text-teal-500 transition-colors ml-1">Sign In</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
