import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertOctagon, DollarSign, TrendingDown } from 'lucide-react';
import { SENSITIVITY_COST_DATA } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

const COMPARISON_BARS = [
  { label: 'F1 MTD Target', hours: 8, fill: '#38bdf8' },
  { label: 'Current Design (T+16h)', hours: 16, fill: '#ef4444' },
  { label: 'After 4 Measures (T+9h)', hours: 9, fill: '#f59e0b' },
];

export const RecoveryDashboard: React.FC = () => {
  const [applyMeasures, setApplyMeasures] = useState(true);

  const activeHours = applyMeasures ? 9 : 16;
  const exceedance = activeHours - 8;
  const pctOfMtd = Math.round((activeHours / 8) * 100);

  return (
    <section id="feasibility" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1">
            08 · Central Finding — Recovery Feasibility &amp; Cost Analysis (Section 3.5)
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Recovery Dashboard &amp; The 1-Hour Residual Gap
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            Testing <code className="text-cyan-300">Investigation + RTO + WRT ≤ MTD</code> on the real timeline exposes why asset-level BIA is insufficient <ProvenanceBadge tag="[GP]" />.
          </p>
        </div>

        <button
          onClick={() => setApplyMeasures((v) => !v)}
          className={`px-4 py-2 rounded-xl text-xs font-mono border transition ${
            applyMeasures
              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
              : 'bg-red-500/15 border-red-400/50 text-red-200'
          }`}
        >
          {applyMeasures ? 'View: After 4 Prep Measures (T+9h)' : 'View: Current Plan Baseline (T+16h)'}
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-mono text-slate-400">F1 Control Function MTD</div>
          <div className="text-3xl font-mono font-bold text-cyan-400 mt-1">8.0 h</div>
          <div className="text-[11px] text-slate-400 mt-1">Local control limit within 1 shift</div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border-amber-500/40">
          <div className="text-xs font-mono text-slate-400">Hidden Investigation Interval</div>
          <div className="text-3xl font-mono font-bold text-amber-400 mt-1">
            {applyMeasures ? '3.0 h' : '6.0 h'}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {applyMeasures ? 'Shortened via Measures 1 & 3' : 'T0→T+6h PLC hash assessment'}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 border-red-500/40">
          <div className="text-xs font-mono text-slate-400">Control Function Ready</div>
          <div className="text-3xl font-mono font-bold text-white mt-1">
            T+{activeHours} h <span className="text-sm text-red-400">(+{exceedance}h over MTD)</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Critical path: SCADA/HMI/EWS ({applyMeasures ? '4h' : '8h'} RTO + 2h WRT)
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-mono text-slate-400">Value of 1 Hour Saved [BA]</div>
          <div className="text-3xl font-mono font-bold text-emerald-400 mt-1">62.5M VND/h</div>
          <div className="text-[11px] text-slate-400 mt-1">7h saved = 437.5M VND/incident (C1 only)</div>
        </div>
      </div>

      {/* Main Charts + Critical Finding */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: F1 Control Recovery vs MTD */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-display font-bold text-white">
              F1 Control Recovery vs. 8h MTD (Figure 11)
            </h3>
            <span className="text-xs font-mono text-amber-300">{pctOfMtd}% of MTD</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COMPARISON_BARS} layout="vertical" margin={{ left: 10, right: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" domain={[0, 18]} stroke="#94a3b8" unit="h" fontSize={11} />
                <YAxis type="category" dataKey="label" width={155} stroke="#cbd5e1" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#070D1F', borderColor: '#38bdf8', fontSize: 12 }}
                />
                <ReferenceLine x={8} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'MTD 8h', fill: '#ef4444', fontSize: 11 }} />
                <Bar dataKey="hours" radius={[0, 8, 8, 0]}>
                  {COMPARISON_BARS.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/40 text-xs text-red-100 leading-relaxed flex gap-2.5">
            <AlertOctagon className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <strong>Key Methodological Finding:</strong> The 4 measures close 7 of 8 hours (16h → 9h), but <strong>cannot close the final 1 hour</strong> because SCADA/HMI/EWS originally had RTO = 8h, leaving zero margin for investigation or 2h testing. Closing the last hour requires reviewing the 8h MTD with the Production Director (e.g., 12h) alongside cautious scripted testing.
            </div>
          </div>
        </div>

        {/* Chart 2: C1 Sensitivity Cost Model */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              C1 Lost Gross Profit Sensitivity (Table 31)
            </h3>
            <ProvenanceBadge tag="[BA]" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SENSITIVITY_COST_DATA} margin={{ left: 0, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="caseName" stroke="#94a3b8" fontSize={10} interval={0} angle={-15} textAnchor="end" height={50} />
                <YAxis stroke="#94a3b8" fontSize={11} unit="B" />
                <Tooltip
                  formatter={(v: number) => [`VND ${v.toFixed(2)} bn`, 'Lost Gross Profit (C1)']}
                  contentStyle={{ backgroundColor: '#070D1F', borderColor: '#38bdf8', fontSize: 12 }}
                />
                <Bar dataKey="lossBn" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 leading-relaxed flex gap-2.5">
            <TrendingDown className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <strong>Lower-Bound Note:</strong> Computed from <code className="text-cyan-300">GP_day = VND 1.5 bn/day</code> (9% margin on 6,000 bn/yr). Excludes unquantified C2–C7 items (furnace holding fuel, investigation fees, replacement hardware, penalties, personal-data costs, reputation).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
