import React from 'react';

const PainSlider = ({ value, onChange, type = "pain" }) => {
    const isPain = type === "pain";
    const gradientClass = isPain ? "slider-gradient-pain" : "slider-gradient-mobility";
    const title = isPain ? "Pain Level" : "Mobility";
    const icon = isPain ? "😣" : "🏃‍♂️";
    const leftLabel = isPain ? "None (1)" : "Stiff (1)";
    const rightLabel = isPain ? "Severe (10)" : "Fluid (10)";

    return (
        <div className="space-y-6 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/20">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="w-2 h-8 bg-teal-500 rounded-full" />
                    <label className="text-slate-900 font-black text-xl uppercase tracking-tighter italic">{title}</label>
                </div>
                <span className="text-3xl filter drop-shadow-lg">{icon}</span>
            </div>
            <div className="relative py-6 px-2">
                <div className={`h-4 w-full rounded-full ${gradientClass} opacity-90 shadow-inner border border-slate-200/50`}></div>
                <input
                    type="range"
                    min="1"
                    max="10"
                    value={value}
                    onChange={(e) => onChange(parseInt(e.target.value))}
                    className="absolute top-6 left-2 right-2 h-4 bg-transparent appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:rounded-2xl [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-[6px] [&::-webkit-slider-thumb]:border-teal-500 [&::-webkit-slider-thumb]:shadow-2xl [&::-webkit-slider-thumb]:shadow-teal-500/30"
                />
            </div>
            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] italic">
                <span>{leftLabel}</span>
                <span>{rightLabel}</span>
            </div>
            <div className="bg-teal-50 py-3 rounded-2xl text-center border border-teal-100 shadow-sm">
                <span className="text-teal-600 font-black uppercase tracking-[0.2em] italic">Current Index: {value} / 10</span>
            </div>
        </div>
    );
};

export default PainSlider;
