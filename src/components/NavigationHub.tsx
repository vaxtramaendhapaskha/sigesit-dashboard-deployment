import React, { useState } from 'react';

interface Props {
  className?: string;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const NAV_ITEMS = [
  { id: 'monitor', label: 'Monitor', icon: '◈' },
  { id: 'sprints', label: 'Sprints', icon: '◉' },
  { id: 'assets', label: 'Assets', icon: '▣' },
  { id: 'reports', label: 'Reports', icon: '◆' },
];

const NavigationHub: React.FC<Props> = ({ className = '', activeTab = 'monitor', onTabChange }) => {
  const [active, setActive] = useState(activeTab);
  const handle = (id: string) => { setActive(id); onTabChange?.(id); };

  const stats = {
    tasks: 12,
    due: 3,
    alerts: 2,
    ops: '98.7%',
  };

  return (
    <div className={`flex flex-col rounded-2xl border border-dark-border bg-dark-card p-5 ${className}`}>
      <div className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">
        Command Deck
      </div>
      <nav className="flex flex-col gap-1.5">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => handle(item.id)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all duration-200 ${
              active === item.id
                ? 'bg-neon-cyan/10 border border-neon-cyan/25 text-neon-cyan shadow-[0_0_12px_rgba(0,240,255,0.08)]'
                : 'border border-transparent text-text-muted hover:bg-dark-card-hover hover:text-text-main'
            }`}
          >
            <span className="text-sm leading-none op-80">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
            {item.id === 'sprints' && (
              <span className="ml-auto text-[10px] bg-neon-pink/20 text-neon-pink px-1.5 py-0.5 rounded-md font-mono">{stats.tasks}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-5 pt-4 border-t border-dark-border-space-y-2">
        <div className="text-[10px] font-bold uppercase tracking-wider text-text-dim mb-2">Fleet Metrics</div>
        {[
          { label: 'Active Tasks', value: stats.tasks.toString(), color: 'text-neon-cyan' },
          { label: 'Due Today', value: stats.due.toString(), color: 'text-neon-yellow' },
          { label: 'Alerts', value: stats.alerts.toString(), color: 'text-neon-pink' },
          { label: 'Uptime', value: stats.ops, color: 'text-neon-green' },
        ].map((s) => (
          <div key={s.label} className="flex items-center justify-between py-1">
            <span className="text-xs text-text-muted">{s.label}</span>
            <span className={`text-xs font-mono font-bold ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NavigationHub;
