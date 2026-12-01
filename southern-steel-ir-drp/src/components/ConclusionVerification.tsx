import React from 'react';
import { AlertCircle, BookOpen, CheckCircle2 } from 'lucide-react';
import { REFERENCES_LIST, VERIFICATION_ITEMS } from '../data/reportData';

export const ConclusionVerification: React.FC = () => {
  return (
    <section id="conclusion" className="py-16 space-y-8 border-t border-slate-800/80">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          12 · Conclusion, Verification Checklist &amp; References
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Summary of Findings, Limitations &amp; Authoritative Sources
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Five Conclusions */}
        <div className="glass-panel rounded-2xl p-6 space-y-3">
          <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Five Key Conclusions (Section 4.1)
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            <li>1. <strong>Decision authority matters as much as tools:</strong> Operational &amp; safety officers hold stop-work and process authority ahead of IT isolation.</li>
            <li>2. <strong>Investigation time is hidden downtime:</strong> T0→T+6h logic integrity checks cannot be skipped before PLC reload.</li>
            <li>3. <strong>Asset-by-asset BIA is insufficient:</strong> SCADA/HMI/EWS (8h) is the true critical path for F1, causing an 8h exceedance (T+16h).</li>
            <li>4. <strong>Preparation closes 7 of 8 hours:</strong> The final 1 hour (T+9h vs 8h MTD) is a target-setting issue for the Production Director.</li>
            <li>5. <strong>Lessons learned feed risk management:</strong> Post-incident outputs update the risk register and SOPs (NIST SP 800-61 Rev. 3).</li>
          </ul>
        </div>

        {/* Items Requiring Group Verification */}
        <div className="glass-panel rounded-2xl p-6 space-y-3 border-amber-500/40">
          <h3 className="text-base font-display font-bold text-amber-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400" /> Items Flagged for Group Verification
          </h3>
          <div className="space-y-2.5 text-xs">
            {VERIFICATION_ITEMS.map((v) => (
              <div key={v.item} className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/25">
                <div className="font-semibold text-amber-200">{v.item}</div>
                <p className="text-slate-300 mt-0.5">{v.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* References */}
      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400" /> References [1]–[15]
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px] text-slate-400 leading-relaxed">
          {REFERENCES_LIST.map((ref) => (
            <div key={ref} className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
              {ref}
            </div>
          ))}
        </div>
      </div>

      <footer className="text-center text-xs font-mono text-slate-500 pt-6 pb-8">
        INS3062 Final Project Showcase · Group 3 (Nguyễn Lan Anh, Lê Thị Thu Hà, Bùi Liên Phương) · Hypothetical Case Study Only
      </footer>
    </section>
  );
};
