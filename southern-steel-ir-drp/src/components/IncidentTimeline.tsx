import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Filter, Flag } from 'lucide-react';
import { IRT_EVENTS } from '../data/reportData';
import { IRTEventRow } from '../types';
import { ProvenanceBadge } from './ProvenanceBadge';

export const IncidentTimeline: React.FC = () => {
  const [phaseFilter, setPhaseFilter] = useState<string>('ALL');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [selectedEvent, setSelectedEvent] = useState<IRTEventRow>(IRT_EVENTS[2]); // T+10 min Level 3 declaration

  const phases = ['ALL', ...Array.from(new Set(IRT_EVENTS.map((e) => e.phase)))];
  const roles = ['ALL', ...Array.from(new Set(IRT_EVENTS.map((e) => e.responsibleGroup)))];

  const filtered = useMemo(
    () =>
      IRT_EVENTS.filter(
        (e) =>
          (phaseFilter === 'ALL' || e.phase === phaseFilter) &&
          (roleFilter === 'ALL' || e.responsibleGroup === roleFilter)
      ),
    [phaseFilter, roleFilter]
  );

  return (
    <section id="timeline" className="py-16 space-y-8">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          06 · Incident Response Table (Table 22 — Exact Scenario Timestamps)
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Interactive Incident Handling &amp; Recovery Timeline
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl mt-1">
          T0 = Day D, 02:00 (night shift). All timestamps and durations are proposed targets <ProvenanceBadge tag="[GP]" />. Filter by lifecycle phase or responsible team and click any marker to inspect.
        </p>
      </div>

      {/* Filters */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 mr-1">
            <Filter className="w-3.5 h-3.5 text-cyan-400" /> Phase:
          </span>
          <select
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:border-cyan-400 outline-none"
          >
            {phases.map((p) => (
              <option key={p} value={p}>
                {p === 'ALL' ? 'All Phases (A–F)' : p}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Team:</span>
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
                roleFilter === r
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Scrollable Interactive Timeline */}
      <div className="glass-panel rounded-2xl p-5 overflow-x-auto">
        <div className="min-w-[820px] relative py-6">
          {/* Animated Timeline Track */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ originX: 0 }}
            className="absolute left-4 right-4 top-12 h-[2px] bg-gradient-to-r from-red-500 via-cyan-400 to-emerald-400"
          />

          <div className="flex gap-4 relative z-10">
            {filtered.map((ev, idx) => {
              const active = selectedEvent.id === ev.id;
              return (
                <motion.button
                  key={ev.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(idx * 0.04, 0.5) }}
                  onClick={() => setSelectedEvent(ev)}
                  className={`w-48 shrink-0 text-left pt-10 px-3 pb-3 rounded-xl border transition-all relative ${
                    active
                      ? 'bg-cyan-500/15 border-cyan-400/70 shadow-glow-cyan'
                      : 'bg-slate-900/75 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {/* Glowing Marker */}
                  <span
                    className={`absolute top-4 left-4 w-4 h-4 rounded-full border-2 ${
                      ev.isGate
                        ? 'bg-amber-400 border-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.8)]'
                        : active
                        ? 'bg-cyan-400 border-white shadow-glow-cyan'
                        : 'bg-slate-950 border-cyan-500'
                    }`}
                  />
                  <div className="text-[11px] font-mono font-bold text-cyan-300 flex items-center justify-between">
                    <span>{ev.timestamp}</span>
                    {ev.isGate && <Flag className="w-3 h-3 text-amber-400" />}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-1 truncate">{ev.responsibleParty}</div>
                  <p className="text-xs text-slate-200 mt-2 line-clamp-3 leading-snug">{ev.actionTaken}</p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Event Detail Drawer */}
      <div className="glass-panel rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-5 border-cyan-500/30">
        <div>
          <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> {selectedEvent.timestamp}
          </div>
          <div className="text-sm font-display font-bold text-white mt-1">{selectedEvent.phase}</div>
          <div className="text-xs font-mono text-slate-400 mt-2">
            Responsible: <span className="text-slate-200">{selectedEvent.responsibleParty}</span>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
          <div className="font-mono text-slate-400 mb-1">Action Taken</div>
          <p className="text-slate-100 leading-relaxed">{selectedEvent.actionTaken}</p>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs">
          <div className="font-mono text-emerald-300 mb-1">Expected Outcome</div>
          <p className="text-emerald-100 leading-relaxed">{selectedEvent.expectedOutcome}</p>
        </div>
      </div>
    </section>
  );
};
