import React, { useState, useRef, useEffect } from 'react';

interface Msg {
  id: number;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  self?: boolean;
  role?: string;
}

const INITIAL: Msg[] = [
  {
    id: 1, sender: 'OrbitOps', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=OrbitOps',
    text: '📡 Mission Control: Sprint 42 deployment queued for 14:00 UTC. All systems nominal.',
    time: '09:14',
    role: 'System',
  },
  {
    id: 2, sender: 'NexDev', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=NexDev',
    text: 'Auth module refactor is ready for review. Added RBAC middleware + token rotation. #pull-request',
    time: '09:27',
    role: 'Senior',
  },
  {
    id: 3, sender: 'VaxtraMaen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=VaxtraMaen',
    text: 'Nice. I will take the UI pass next — glassmorphism overlay for the new panel.',
    time: '09:31',
    self: true,
    role: 'Diamond',
  },
  {
    id: 4, sender: 'PixelK', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=PixelK',
    text: 'QA flagged a gecko on the timeline filter. Dropdown z-index conflict w/ the chart layer.',
    time: '09:45',
    role: 'Mid',
  },
  {
    id: 5, sender: 'OrbitOps', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=OrbitOps',
    text: '⚠ Alert: Staging DB approaching 85% capacity. Auto-scaling triggered.',
    time: '10:02',
    role: 'System',
  },
];

const CHANNELS = ['general', 'sprint-42', 'ops-alerts', 'design-review'];

const CommunicationTerminal: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL);
  const [input, setInput] = useState('');
  const [activeCh, setActiveCh] = useState('general');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing]);

  const send = () => {
    if (!input.trim()) return;
    const m: Msg = {
      id: Date.now(),
      sender: 'VaxtraMaen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=VaxtraMaen',
      text: input.trim(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      self: true,
      role: 'Diamond',
    };
    setMsgs((prev) => [...prev, m]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'OrbitOps',
          avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=OrbitOps',
          text: `✓ Message relay acknowledged on channel #${activeCh}.`,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          role: 'System',
        },
      ]);
    }, 1800);
  };

  return (
    <div className={`flex flex-col rounded-2xl border border-dark-border bg-dark-card overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-dark-border bg-dark-bg/50">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-neon-cyan"># {activeCh}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></span>
        </div>
        <div className="flex gap-1">
          {CHANNELS.map((ch) => (
            <button
              key={ch}
              onClick={() => setActiveCh(ch)}
              className={`text-[10px] px-2 py-1 rounded transition-all ${
                activeCh === ch ? 'bg-neon-cyan/15 text-neon-cyan' : 'text-text-dim hover:text-text-muted'
              }`}
            >
              #{ch}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {msgs.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.self ? 'flex-row-reverse' : ''}`}>
            <div className="relative mt-0.5">
              <img src={msg.avatar} alt="" className="w-8 h-8 rounded-lg bg-dark-bg border border-dark-border object-cover" />
              {msg.role === 'System' && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-neon-cyan border border-dark-card"></span>
              )}
            </div>
            <div className={`max-w-[75%] ${msg.self ? 'bg-neon-cyan/10 border-neon-cyan/25' : 'bg-dark-bg border-dark-border'} rounded-xl px-3 py-2 border`}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className={`text-xs font-bold ${msg.self ? 'text-neon-cyan' : 'text-text-main'}`}>{msg.sender}</span>
                {msg.role && msg.role !== 'System' && (
                  <span className="text-[9px] px-1 rounded bg-dark-border text-text-dim">{msg.role}</span>
                )}
                <span className="text-[10px] text-text-dim">{msg.time}</span>
              </div>
              <div className="text-[13px] text-text-main leading-relaxed">{msg.text}</div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-2 text-[11px] text-text-dim pl-11">
            <span className="animate-pulse">OrbitOps is typing...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-3 py-2.5 border-t border-dark-border bg-dark-bg/50">
        <div className="flex items-center gap-2 rounded-xl border border-dark-border bg-dark-bg px-3 py-2 focus-within:border-neon-cyan/40 transition-colors">
          <span className="text-neon-cyan text-sm">{'>'}</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
            placeholder="Type transmission..."
            className="flex-1 bg-transparent outline-none text-sm text-text-main placeholder:text-text-dim"
          />
          <button
            onClick={send}
            className={`text-xs font-bold px-3 py-1 rounded-md transition-all ${
              input.trim() ? 'bg-neon-cyan text-dark-bg hover:bg-neon-cyan/80' : 'bg-dark-border text-text-dim cursor-not-allowed'
            }`}
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunicationTerminal;
