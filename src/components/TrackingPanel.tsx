import React from 'react';

interface Props {
  className?: string;
}

const TrackingPanel: React.FC<Props> = ({ className = '' }) => {
  const user = {
    username: 'VaxtraMaen',
    displayName: 'Vaxtra Maendhapaskha',
    tier: 'Diamond',
    tierLevel: 4,
    xp: 8742,
    xpMax: 12000,
    status: 'online',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=VaxtraMaen',
    rank: '#42',
    streak: 15,
    kd: '3.84',
    games: 1247,
    winRate: 68.4,
  };

  const tierColors = [
    'from-gray-400 to-gray-600',
    'from-amber-400 to-amber-700',
    'from-sky-400 to-sky-600',
    'from-violet-400 to-purple-600',
    'from-rose-400 to-fuchsia-600',
    'from-amber-300 to-yellow-500',
  ];

  const xpPercent = Math.round((user.xp / user.xpMax) * 100);

  return (
    <div className={`rounded-2xl border border-dark-border bg-dark-card p-5 ${className}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <img
            src={user.avatar}
            alt="Avatar"
            className="w-16 h-16 rounded-full border-2 border-dark-border object-cover"
          />
          <span
            className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-dark-card ${
              user.status === 'online' ? 'bg-neon-green' : 'bg-text-dim'
            }`}
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-text-main">{user.displayName}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-dark-border text-text-muted">@{user.username}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className={`text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r ${tierColors[user.tierLevel]} bg-clip-text text-transparent`}
            >
              {user.tier}
            </span>
            <span className="text-[10px] text-text-dim">• Rank {user.rank}</span>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-text-muted mb-1">
          <span>Level {user.tierLevel + 1} Progress</span>
          <span className="text-neon-cyan font-mono">{xpPercent}%</span>
        </div>
        <div className="h-2 rounded-full bg-dark-border overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-500"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-text-dim mt-1">
          <span>{user.xp.toLocaleString()} XP</span>
          <span>{user.xpMax.toLocaleString()} XP</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-dark-border">
        {[
          { label: 'Win Rate', value: `${user.winRate}%`, color: 'text-neon-green' },
          { label: 'Streak', value: `${user.streak}D`, color: 'text-neon-yellow' },
          { label: 'K/D', value: user.kd, color: 'text-neon-pink' },
        ].map((stat) => (
          <div key={stat.label} className="text-center rounded-lg bg-dark-bg/60 py-2">
            <div className={`text-sm font-mono font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] text-text-dim uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackingPanel;
