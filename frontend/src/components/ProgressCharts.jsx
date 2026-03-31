import React from 'react';

const ProgressCharts = ({ data = [] }) => {
    // Determine if we have real data to plot
    const hasData = data && data.length > 1;

    // Generate dynamic path for Actual vs Predicted
    const generateRecoveryPath = (type) => {
        if (!hasData) {
            return type === 'predicted'
                ? "M 0 160 Q 100 120, 200 80 T 400 20"
                : "M 0 160 Q 80 140, 160 90 T 320 40 L 400 10";
        }

        const width = 400;
        const height = 160;
        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const score = type === 'predicted' ? d.ml_predicted_pct : (d.mobility_score * 10);
            const y = height - (score * (height / 100));
            return { x, y };
        });

        return points.reduce((path, p, i) =>
            path + (i === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`), "");
    };

    // Generate dynamic path for Pain
    const generatePainPath = (isArea = false) => {
        if (!hasData) return "M 0 40 Q 50 60, 100 80 T 200 100 T 300 120 T 400 140";

        const width = 400;
        const height = 140;
        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - (d.pain_score * (height / 10));
            return { x, y };
        });

        let path = points.reduce((p, pt, i) =>
            p + (i === 0 ? `M ${pt.x} ${pt.y}` : ` L ${pt.x} ${pt.y}`), "");

        if (isArea) {
            path += ` V ${height} H 0 Z`;
        }
        return path;
    };

    return (
        <div className="grid grid-cols-1 gap-4">
            {/* Predicted vs Actual Line Chart Component Mockup */}
            <div className="bg-white/80 p-6 rounded-[2rem] border border-slate-200/50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight italic">Actual vs Predicted</h4>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Recovery Completion %</p>
                    </div>
                    <div className="flex gap-4 text-[8px] font-black uppercase tracking-widest">
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-teal-500"></span> Actual</span>
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-400"></span> Predicted</span>
                    </div>
                </div>

                {/* Chart Mockup with Vibrant Colors */}
                <div className="h-44 w-full relative flex items-end justify-between px-2 border-b border-l border-slate-100 pb-1">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 160">
                        <defs>
                            <linearGradient id="actualLineGradient" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#14b8a6" />
                                <stop offset="100%" stopColor="#0d9488" />
                            </linearGradient>
                        </defs>
                        {/* Predicted Line (Dashed) */}
                        <path d={generateRecoveryPath('predicted')} fill="none" stroke="#94a3b8" strokeDasharray="6" strokeWidth="2.5" opacity="0.6" />

                        {/* Actual Line */}
                        <path d={generateRecoveryPath('actual')} fill="none" stroke="url(#actualLineGradient)" strokeWidth="4.5" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            {/* Pain Level Area Chart Mockup */}
            <div className="bg-white/80 p-6 rounded-[2rem] border border-slate-200/50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight italic">Pain Management</h4>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Pain Level (VAS Scale)</p>
                    </div>
                    <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-2 py-1 rounded-lg">
                        {hasData ? `${((data[0].pain_score - data[data.length - 1].pain_score)).toFixed(1)} reduction` : "-2.4 avg"}
                    </span>
                </div>

                {/* Area Chart Mockup with Orange/Amber Color Grading */}
                <div className="h-44 w-full relative overflow-hidden rounded-2xl border border-slate-100/50">
                    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 140">
                        <defs>
                            <linearGradient id="painAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d={generatePainPath(true)} fill="url(#painAreaGrad)"></path>
                        <path d={generatePainPath(false)} fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round"></path>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default ProgressCharts;
