import React, { useState } from 'react';

interface Props {
  className?: string;
}

const METRICS = {
  dailyAvg: 94,
  weeklyTrend: [72, 80, 78, 95, 88, 92, 94],
  tasksDone: 247,
  bestScore: 100,
  winStreak: 15,
  flawless: 4,
};

const BAR_COLORS = [
  'bg-sky-400', 'bg-sky-400', 'bg-sky-400', 'bg-neon-cyan',
  'bg-neon-cyan', 'bg-neon-green', 'bg-neon-green'
];

const HIGHLIGHTS = [
  { label: 'Tasks Completed', value: METRICS.tasksDone, pct: 82, color: 'text-neon-cyan' },
  { label: 'Flawless Runs', value: METRICS.flawless, pct: 60, color: 'text-neon-yellow' },
  { label: 'Win Streak', value: METRICS.winStreak, pct: 75, color: 'text-neon-pink' },
];

const ProductivityMetric: React.FC<Props> = ({ className = '' }) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={`rounded-2xl border border-dark-border bg-dark-card p-5 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-text-muted">
            Combat Readiness
          </div>
          <div className="text-[10px] text-text-dim mt-0.5">Weekly performance analysis</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-neon-cyan font-mono">{METRICS.dailyAvg}%</div>
          <div className="text-[10px] text-text-dim">Daily Avg</div>
        </div>
      </div>

      <div className="flex items-end justify-between h-36 gap-2 mb-3 px-1">
        {METRICS.weeklyTrend.map((v, i) => {
          const isHov = hovered === i;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
              {isHov && (
                <div className="absolute -top-6 text-[10px] bg-dark-border px-1.5 py-0.5 rounded text-text-main font-mono">{v}%</div>
              )}
              <div
                className="w-full rounded-t-md transition-all duration-300 opacity-80 group-hover:opacity-100"
                style={{ height: `${v * 0.9}%` }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className={`w-full h-full rounded-t-md ${BAR_COLORS[i]} ${i > 3 ? 'shadow-[0_0_10px_rgba(0,240,255,0.25)]' : ''}`} />
              </div>
              <div className="text-[9px] text-text-dim uppercase">
                {['M','T','W','T','F','S','S'][i]}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-dark-border">
        {HIGHLIGHTS.map((h) => (
          <div key={h.label} className="rounded-xl bg-dark-bg/50 p-3 border border-dark-border/50">
            <div className={`text-lg font-mono font-bold ${h.color}`}>{h.value}</div>
            <div className="text-[10px] text-text-dim mt-1">{h.label}</div>
            <div className="mt-2 h-1 rounded-full bg-dark-border overflow-hidden">
              <div
                className={`h-full rounded-full ${h.color.replace('text-', 'bg-')}`}
                style={{ width: `${h.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductivityMetric;
