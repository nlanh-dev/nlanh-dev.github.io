import React from 'react';
import { ProvenanceTag } from '../types';

const TAG_META: Record<ProvenanceTag, { title: string; style: string }> = {
  '[n]': {
    title: 'Cited from textbook, NIST/ISO standard, or legal instrument',
    style: 'bg-slate-800/90 text-slate-300 border-slate-600/60',
  },
  '[BA]': {
    title: 'Baseline assumption — plant description from midterm project (not a real-world survey)',
    style: 'bg-blue-950/80 text-blue-300 border-blue-500/40',
  },
  '[SA]': {
    title: 'Scenario assumption — added to construct this hypothetical incident',
    style: 'bg-amber-950/70 text-amber-300 border-amber-500/40',
  },
  '[GP]': {
    title: 'Group proposal — target, threshold, or measure requiring owner/Board approval',
    style: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40',
  },
};

export const ProvenanceBadge: React.FC<{ tag: ProvenanceTag }> = ({ tag }) => {
  const meta = TAG_META[tag];
  return (
    <span
      title={meta.title}
      className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded border cursor-help ${meta.style}`}
    >
      {tag}
    </span>
  );
};
