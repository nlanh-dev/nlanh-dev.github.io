import React from 'react';
import { FileLock2, Megaphone, Scale } from 'lucide-react';
import { ProvenanceBadge } from './ProvenanceBadge';

export const CommunicationLegalSection: React.FC = () => {
  return (
    <section id="legal" className="py-16 space-y-8">
      <div>
        <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          09 · Communication, Vietnamese Legal Framework &amp; Evidence (Section 3.6)
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Notification Duties, Chain of Custody &amp; Ransom Policy
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Legal Obligations */}
        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-display font-bold text-white">
              <Scale className="w-4 h-4 text-cyan-400" /> Legal Triggers (VN, Nov 2026)
            </span>
            <ProvenanceBadge tag="[n]" />
          </div>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-semibold text-cyan-300">Law on Cybersecurity No. 116/2025/QH15 &amp; Decree 331/2026/NĐ-CP</div>
              <p className="mt-1">Effective 1 Jul 2026 (replaces 2018 Cybersecurity Law &amp; 2015 Network Info Security Law). Applies immediately: implement IRP &amp; report promptly; check if plant OT is classified as important to national security.</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-semibold text-amber-300">Law on Personal Data Protection No. 91/2025/QH15 (Art. 23) &amp; Decree 356/2025/NĐ-CP</div>
              <p className="mt-1">Effective 1 Jan 2026. If suspected HR data copying is confirmed, notify authority within <strong>72 hours of detection</strong> using Form No. 08.</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="font-semibold text-slate-200">Law on Occupational Safety &amp; Hygiene No. 84/2015/QH13</div>
              <p className="mt-1">Immediate reporting if an OT incident causes an occupational accident (not triggered in this scenario).</p>
            </div>
          </div>
        </div>

        {/* Comms & Ransom Policy */}
        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-display font-bold text-white">
              <Megaphone className="w-4 h-4 text-blue-400" /> Out-of-Band Comms &amp; Policy
            </span>
            <ProvenanceBadge tag="[GP]" />
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="p-2.5 rounded-lg bg-slate-900/75 border border-slate-800">
              <strong>Out-of-band channels:</strong> Telephone &amp; printed 24/7 contact list (office e-mail is inside compromise scope).
            </li>
            <li className="p-2.5 rounded-lg bg-slate-900/75 border border-slate-800">
              <strong>General &amp; Production Director:</strong> Phone call within <strong>30 min</strong> (confirmed facts only); Board report within <strong>4 h</strong>.
            </li>
            <li className="p-2.5 rounded-lg bg-slate-900/75 border border-slate-800">
              <strong>Single Spokesperson:</strong> Legal-approved statements only; contractor notified within 1 h; customers alerted at BCP activation (T+4 h).
            </li>
          </ul>
          <div className="p-3 rounded-xl bg-red-950/30 border border-red-500/40 text-xs text-red-100">
            <strong>Ransom Policy [10]:</strong> No negotiation or payment without Board, Legal, and competent authorities. Recovery relies strictly on 3-2-1-1-0 offline backups.
          </div>
        </div>

        {/* Evidence Priority */}
        <div className="glass-panel rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-display font-bold text-white">
              <FileLock2 className="w-4 h-4 text-emerald-400" /> Volatile-First Evidence Order
            </span>
            <ProvenanceBadge tag="[GP]" />
          </div>
          <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside">
            <li>Running IT host memory <em>(never on live OT control hosts)</em></li>
            <li>TAP network captures &amp; firewall logs (export &amp; hash)</li>
            <li>NIDPS, SIEM &amp; authentication-server logs</li>
            <li>Disk images of encrypted IT hosts (keep originals)</li>
            <li>Separate camera photos of HMI ransom notes</li>
            <li>Running PLC logic &amp; parameters (with OT-lead consent)</li>
            <li>Historian logs &amp; paper shift logs reconciliation</li>
          </ol>
        </div>
      </div>
    </section>
  );
};
