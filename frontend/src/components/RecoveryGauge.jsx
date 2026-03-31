import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const RecoveryGauge = ({ value }) => {
    let color = "#ef4444"; // red
    if (value >= 70) color = "#10b981"; // green
    else if (value >= 40) color = "#f59e0b"; // amber

    return (
        <div className="w-28 h-28 relative flex items-center justify-center group">
            <div className="absolute inset-0 bg-white rounded-full shadow-2xl shadow-slate-200/50 border border-slate-100 transition-transform group-hover:scale-105" />
            <CircularProgressbar
                value={value}
                text=""
                strokeWidth={12}
                styles={buildStyles({
                    pathColor: color,
                    trailColor: '#f1f5f9',
                    strokeLinecap: 'round',
                    pathTransitionDuration: 1.5,
                })}
                className="p-3 relative z-10"
            />
            <div className="absolute z-20 flex flex-col items-center">
                <span className="text-2xl font-black text-slate-900 tracking-tighter">{Math.round(value)}%</span>
            </div>
        </div>
    );
};

export default RecoveryGauge;
