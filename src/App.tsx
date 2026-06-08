import { useState } from 'react';
import TrackingPanel from './components/TrackingPanel';
import NavigationHub from './components/NavigationHub';
import ProductivityMetric from './components/ProductivityMetric';
import HistoryTimeline from './components/HistoryTimeline';
import CommunicationTerminal from './components/CommunicationTerminal';

function App() {
  const [activeTab, setActiveTab] = useState('monitor');

  return (
    <div className="h-full bg-dark-bg text-text-main overflow-hidden">
      <header className="h-14 flex items-center justify-between px-5 border-b border-dark-border bg-dark-card">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-dark-bg font-extrabold text-xs">
            SG
          </div>
          <span className="text-sm font-bold tracking-wide text-text-main">SiGesit</span>
          <span className="text-[10px] text-text-dim hidden sm:inline">Pro Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-text-dim">Build v1.0.0</span>
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
          <span className="text-[10px] text-neon-green">ONLINE</span>
        </div>
      </header>

      <div className="flex h-[calc(100%-3.5rem)]">
        <aside className="w-64 flex-shrink-0 border-r border-dark-border overflow-y-auto p-4 hidden md:block">
          <div className="animate-slide-in">
            <TrackingPanel />
          </div>
          <div className="mt-4 animate-slide-in animate-slide-in-delay-1">
            <NavigationHub activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-4 md:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="animate-slide-in animate-slide-in-delay-1">
                <ProductivityMetric />
              </div>
              <div className="animate-slide-in animate-slide-in-delay-2 flex-1 min-h-[320px]">
                <HistoryTimeline />
              </div>
            </div>

            <div className="animate-slide-in animate-slide-in-delay-3 min-h-[420px] lg:min-h-0">
              <CommunicationTerminal className="h-full lg:h-[calc(100vh-5rem)] max-h-[700px]" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
