import React, { useState } from 'react';
import { Menu, ShieldAlert, X } from 'lucide-react';

export interface NavItem {
  id: string;
  num: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'context', num: '02', label: 'IT–OT Architecture' },
  { id: 'scenario', num: '03', label: 'Attack Sim' },
  { id: 'bia', num: '04', label: 'BIA Metrics' },
  { id: 'irp', num: '05', label: 'IR Lifecycle & Safety' },
  { id: 'timeline', num: '06', label: 'IR Timeline' },
  { id: 'drp', num: '07', label: 'DRP & 3-2-1-1-0' },
  { id: 'feasibility', num: '08', label: 'Feasibility & Cost' },
  { id: 'legal', num: '09', label: 'Comms & Legal' },
  { id: 'roadmap', num: '10', label: 'Roadmap' },
  { id: 'tabletop', num: '11', label: 'Tabletop Sim' },
  { id: 'conclusion', num: '12', label: 'Conclusion & Refs' },
];

interface CommandNavProps {
  activeSection: string;
}

export const CommandNav: React.FC<CommandNavProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Status Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-500/20 bg-[#040814]/85 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-4 h-14 flex items-center justify-between">
          <a href="#overview" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-cyan-400/40 flex items-center justify-center shadow-glow-cyan">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="text-xs font-display font-bold tracking-wider text-white">
                SOUTHERN STEEL <span className="text-cyan-400">CSIRT</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">
                INS3062 · TOPIC 15 · GROUP 3
              </div>
            </div>
          </a>

          {/* Provenance Legend */}
          <div className="hidden xl:flex items-center gap-3 text-[11px] font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700">[n] Cited</span>
            <span className="px-2 py-0.5 rounded bg-blue-950/70 border border-blue-500/30 text-blue-300">[BA] Baseline</span>
            <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30 text-amber-300">[SA] Scenario</span>
            <span className="px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-cyan-300">[GP] Proposal</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-[11px] font-mono text-red-300">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              SCENARIO: LEVEL 3 OT/IT
            </div>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex fixed left-4 top-20 bottom-6 w-52 z-40 flex-col justify-between glass-panel rounded-2xl p-3">
        <div className="space-y-1 overflow-y-auto pr-1">
          <div className="px-2 pb-2 text-[10px] font-mono uppercase tracking-widest text-cyan-400/80">
            Command Modules
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 shadow-glow-cyan font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <span className={`font-mono text-[10px] ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                  {item.num}
                </span>
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="pt-3 border-t border-slate-800/80 px-2 text-[10px] font-mono text-slate-500 space-y-1">
          <div>T0 = Day D, 02:00</div>
          <div className="text-amber-400/90">Hypothetical Case Study</div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#040814]/95 backdrop-blur-xl pt-16 px-5 pb-6 overflow-y-auto lg:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-sm ${
                    isActive
                      ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300'
                  }`}
                >
                  <span className="font-mono text-xs text-cyan-400">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
