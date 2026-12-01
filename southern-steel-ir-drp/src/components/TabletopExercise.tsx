import React, { useState } from 'react';
import { CheckCircle, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { TABLETOP_INJECTS } from '../data/reportData';
import { ProvenanceBadge } from './ProvenanceBadge';

export const TabletopExercise: React.FC = () => {
  const [injectIdx, setInjectIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const current = TABLETOP_INJECTS[injectIdx];
  const chosenOptionId = answers[current.id];
  const chosenOption = current.options.find((o) => o.id === chosenOptionId);

  const totalScore = TABLETOP_INJECTS.reduce((sum, inj) => {
    const opt = inj.options.find((o) => o.id === answers[inj.id]);
    return sum + (opt ? opt.scoreDelta : 0);
  }, 0);

  return (
    <section id="tabletop" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-1">
            11 · Interactive Learning Simulation (Proposed Design — Not Yet Conducted)
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Tabletop Exercise Simulator (Table 37)
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            Status in PDF: <strong className="text-amber-300">“Not yet exercised”</strong>. This interactive simulator lets learners test decisions against the group’s proposed benchmark <ProvenanceBadge tag="[GP]" /> (Table 42 pass mark: ≥ 15/20, no zero criteria).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs font-mono">
            Sim Score: <span className="text-cyan-400 font-bold">{totalScore} / 20</span>
          </div>
          <button
            onClick={() => {
              setAnswers({});
              setInjectIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Sim
          </button>
        </div>
      </div>

      {/* Inject Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABLETOP_INJECTS.map((inj, idx) => {
          const answered = Boolean(answers[inj.id]);
          const active = idx === injectIdx;
          return (
            <button
              key={inj.id}
              onClick={() => setInjectIdx(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono border transition ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : answered
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              Inject {inj.id} ({inj.time})
            </button>
          );
        })}
      </div>

      {/* Active Inject Card */}
      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300">
            Simulated Clock: {current.time} · PDF Observed: {current.observedStatus}
          </span>
          <ProvenanceBadge tag="[GP]" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-display font-bold text-white">{current.inject}</h3>
          <div className="flex flex-wrap gap-2 text-xs text-cyan-300 font-mono">
            {current.questions.map((q) => (
              <span key={q} className="inline-flex items-center gap-1 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                <HelpCircle className="w-3.5 h-3.5" /> {q}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {current.options.map((opt) => {
            const isPicked = chosenOptionId === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: opt.id }))}
                className={`w-full text-left p-4 rounded-xl border text-sm transition-all ${
                  isPicked
                    ? opt.isOptimal
                      ? 'bg-emerald-950/40 border-emerald-400 text-emerald-100'
                      : 'bg-red-950/40 border-red-400 text-red-100'
                    : 'bg-slate-900/70 border-slate-800 text-slate-200 hover:border-cyan-500/50'
                }`}
              >
                <span className="font-mono text-cyan-400 mr-2 uppercase">[{opt.id}]</span>
                {opt.label}
              </button>
            );
          })}
        </div>

        {chosenOption && (
          <div className="space-y-3 pt-2">
            <div
              className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                chosenOption.isOptimal
                  ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100'
                  : 'bg-red-950/30 border-red-500/50 text-red-100'
              }`}
            >
              {chosenOption.isOptimal ? (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              )}
              <div>{chosenOption.feedback}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs text-slate-200 leading-relaxed">
              <strong className="font-mono text-cyan-400 block mb-1">
                Expected Decision Benchmark (Table 37 [GP]):
              </strong>
              {current.expectedDecision}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
