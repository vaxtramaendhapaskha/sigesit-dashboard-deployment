import React, { useState } from 'react';

interface HistoryItem {
  id: number;
  type: 'mission' | 'achievement' | 'alert' | 'reward';
  title: string;
  desc: string;
  time: string;
  xp: number;
  tier: string;
}

const HISTORY: HistoryItem[] = [
  { id: 1, type: 'achievement', title: 'Flawless Victory', desc: 'Completed 5 sprints with 0 defects', tier: 'Diamond', time: '2h ago', xp: 500 },
  { id: 2, type: 'mission', title: 'Critical Deploy', desc: 'Production hotfix for payment gateway', tier: 'Platinum', time: '5h ago', xp: 300 },
  { id: 3, type: 'reward', title: 'Team MVP', desc: 'Highest sprint velocity this month', tier: 'Gold', time: '1d ago', xp: 750 },
  { id: 4, type: 'alert', title: 'Incident Resolved', desc: 'DB failover executed in 12s', tier: 'Silver', time: '1d ago', xp: 200 },
  { id: 5, type: 'mission', title: 'Feature Ship', desc: 'Dashboard dark mode + glassmorphism', tier: 'Platinum', time: '2d ago', xp: 400 },
  { id: 6, type: 'achievement', title: 'Speedrun', desc: 'PR merged < 15 minutes', tier: 'Diamond', time: '3d ago', xp: 350 },
  { id: 7, type: 'reward', title: 'Mentor Badge', desc: 'Onboarded 3 junior devs', tier: 'Gold', time: '4d ago', xp: 600 },
  { id: 8, type: 'mission', title: 'Refactor Sprint', desc: 'Legacy codebase modernization', tier: 'Silver', time: '5d ago', xp: 250 },
];

const FILTER_OPTIONS = ['All', 'Mission', 'Achievement', 'Reward', 'Alert'];

const TYPE_ICON: Record<string, string> = {
  mission: '▶',
  achievement: '★',
  reward: '◆',
  alert: '⚠',
};

const TYPE_COLORS: Record<string, string> = {
  mission: 'text-neon-cyan',
  achievement: 'text-neon-yellow',
  reward: 'text-neon-purple',
  alert: 'text-neon-pink',
};

const HistoryTimeline: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? HISTORY : HISTORY.filter((h) => h.type.toLowerCase() === filter.toLowerCase());

  return (
    <div className={`rounded-2xl border border-dark-border bg-dark-card p-5 flex flex-col h-full ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-bold uppercase tracking-widest text-text-muted">Tactical Log</div>
        <div className="flex gap-1">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[10px] px-2 py-1 rounded-md uppercase tracking-wider transition-all ${
                filter === f
                  ? 'bg-neon-cyan/15 text-neon-cyan border border-neon-cyan/30'
                  : 'bg-dark-bg text-text-dim border border-dark-border hover:text-text-muted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 scrollbar-thin pr-1">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 p-3 rounded-xl bg-dark-bg/40 border border-dark-border/40 hover:border-dark-border-light hover:bg-dark-card-hover transition-all"
          >
            <div className={`w-8 h-8 flex items-center justify-center rounded-lg bg-dark-bg border border-dark-border text-sm ${TYPE_COLORS[item.type]}`}>
              {TYPE_ICON[item.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-text-main truncate">{item.title}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded bg-dark-bg border border-dark-border text-text-muted`}>
                  +{item.xp} XP
                </span>
              </div>
              <div className="text-xs text-text-muted mt-0.5">{item.desc}</div>
              <div className="text-[10px] text-text-dim mt-1 flex items-center gap-2">
                <span>{item.time}</span>
                <span>•</span>
                <span className="font-mono text-text-dim">{item.tier}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryTimeline;
