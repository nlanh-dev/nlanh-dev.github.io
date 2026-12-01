import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Eye, EyeOff, Info, Layers, Server, Shield } from 'lucide-react';
import { ARCH_NODES } from '../data/reportData';
import { ArchNode, NetworkZoneId } from '../types';
import { ProvenanceBadge } from './ProvenanceBadge';

const ZONES: { id: NetworkZoneId; title: string; badge: string; border: string }[] = [
  { id: 'internet', title: 'External / Internet', badge: 'Untrusted', border: 'border-slate-600/50' },
  { id: 'it', title: 'Enterprise Network — IT (Purdue Levels 4/5)', badge: '8 IT Staff · No CISO [BA]', border: 'border-blue-500/40' },
  { id: 'idmz', title: 'Industrial DMZ (Level 3.5) + FW1 & FW2', badge: 'Contractor Bypass Flaw [SA]', border: 'border-amber-500/40' },
  { id: 'ot_l3', title: 'Operations Network — OT (Level 3)', badge: 'Legacy Win XP/7 EWS [BA]', border: 'border-cyan-500/40' },
  { id: 'control_l0_2', title: 'Control Network (Levels 2/1) & Level 0 + Separate SIS', badge: 'Safety-Critical', border: 'border-red-500/40' },
];

export const SystemContextArch: React.FC = () => {
  const [visibleZones, setVisibleZones] = useState<Record<NetworkZoneId, boolean>>({
    internet: true,
    it: true,
    idmz: true,
    ot_l3: true,
    control_l0_2: true,
  });
  const [highlightRisk, setHighlightRisk] = useState(true);
  const [selectedNode, setSelectedNode] = useState<ArchNode>(ARCH_NODES[6]); // FW2 default
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleZone = (z: NetworkZoneId) => {
    setVisibleZones((prev) => ({ ...prev, [z]: !prev[z] }));
  };

  const getStatusStyle = (s: ArchNode['scenarioStatus']) => {
    switch (s) {
      case 'encrypted':
      case 'tampered_suspected':
        return 'border-red-500/60 bg-red-950/30 text-red-100';
      case 'entry_point':
      case 'bypassed':
        return 'border-amber-500/60 bg-amber-950/25 text-amber-100';
      case 'detection_fired':
        return 'border-emerald-400/70 bg-emerald-950/30 text-emerald-100';
      default:
        return 'border-cyan-500/40 bg-slate-900/70 text-slate-100';
    }
  };

  return (
    <section id="context" className="py-16 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
            02 · System Context &amp; Figure 6 Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Interactive IT–OT Segmented Architecture
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mt-1">
            Purdue model with two firewalls (FW1, FW2) and an Industrial DMZ <ProvenanceBadge tag="[BA]" />. A temporary contractor remote-access exception bypasses the IDMZ and creates the propagation path <ProvenanceBadge tag="[SA]" />.
          </p>
        </div>

        <button
          onClick={() => setHighlightRisk((v) => !v)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono border transition ${
            highlightRisk
              ? 'bg-red-500/15 border-red-400/60 text-red-200 shadow-glow-red'
              : 'bg-slate-900 border-slate-700 text-slate-300'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-red-400" />
          {highlightRisk ? 'Propagation Risk Path: ON' : 'Propagation Risk Path: OFF'}
        </button>
      </div>

      {/* Layer Toggles */}
      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 mr-2">
          <Layers className="w-3.5 h-3.5 text-cyan-400" /> Network Layers:
        </span>
        {ZONES.map((z) => (
          <button
            key={z.id}
            onClick={() => toggleZone(z.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border transition ${
              visibleZones[z.id]
                ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                : 'bg-slate-900/60 border-slate-800 text-slate-500'
            }`}
          >
            {visibleZones[z.id] ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            {z.title.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* Diagram + Inspector Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 glass-panel rounded-2xl p-5 relative overflow-hidden space-y-4">
          {/* Animated data-flow indicator header */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-3">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Click any node to inspect Purdue level, CIA impact &amp; controls
            </span>
            {highlightRisk && (
              <span className="text-red-400 flex items-center gap-1">
                ● Active Bypass: Contractor Exception → FW2 → EWS
              </span>
            )}
          </div>

          <div className="space-y-4 relative">
            {ZONES.filter((z) => visibleZones[z.id]).map((zone, idx) => {
              const nodes = ARCH_NODES.filter((n) => n.zone === zone.id);
              return (
                <div key={zone.id} className="relative">
                  <div className={`rounded-xl border p-3.5 bg-[#050b1b]/80 ${zone.border}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-display font-semibold text-slate-200">
                        {zone.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/90 text-slate-300">
                        {zone.badge}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {nodes.map((node) => {
                        const isSelected = selectedNode.id === node.id;
                        const isRiskNode =
                          highlightRisk &&
                          (node.scenarioStatus === 'entry_point' ||
                            node.scenarioStatus === 'bypassed' ||
                            node.scenarioStatus === 'encrypted' ||
                            node.scenarioStatus === 'tampered_suspected');
                        return (
                          <motion.button
                            key={node.id}
                            whileHover={{ y: -2 }}
                            onMouseEnter={() => setHoveredId(node.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => setSelectedNode(node)}
                            className={`relative text-left p-3 rounded-xl border transition-all ${getStatusStyle(
                              node.scenarioStatus
                            )} ${isSelected ? 'ring-2 ring-cyan-400 shadow-glow-cyan' : ''} ${
                              isRiskNode ? 'shadow-[0_0_16px_rgba(239,68,68,0.18)]' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs font-semibold leading-snug">{node.label}</span>
                              <ProvenanceBadge tag={node.tag} />
                            </div>
                            <div className="text-[10px] font-mono opacity-75 mt-1">{node.purdue}</div>
                            {hoveredId === node.id && (
                              <div className="mt-1.5 text-[10px] text-cyan-200 font-mono">
                                Click for details →
                              </div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated Data Flow Connector between layers */}
                  {idx < ZONES.filter((z) => visibleZones[z.id]).length - 1 && (
                    <div className="flex items-center justify-center h-6 relative">
                      <div className="w-[2px] h-full bg-slate-700 overflow-hidden relative">
                        <motion.div
                          animate={{ y: [-12, 24] }}
                          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                          className={`w-full h-3 ${
                            highlightRisk ? 'bg-gradient-to-b from-red-400 to-cyan-400' : 'bg-cyan-400'
                          }`}
                        />
                      </div>
                      {highlightRisk && zone.id === 'it' && (
                        <span className="ml-3 text-[10px] font-mono text-red-400 bg-red-950/70 border border-red-500/40 px-2 py-0.5 rounded">
                          Bypass Path (T−20h → T0) skips IDMZ
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Node Detail Panel */}
        <div className="xl:col-span-4 glass-panel rounded-2xl p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase">
                <Server className="w-4 h-4" /> Node Inspector
              </div>
              <ProvenanceBadge tag={selectedNode.tag} />
            </div>

            <div>
              <h3 className="text-lg font-display font-bold text-white">{selectedNode.label}</h3>
              <p className="text-xs font-mono text-cyan-300 mt-0.5">
                {selectedNode.purdue} · {selectedNode.osOrTech}
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-mono text-slate-400 mb-1 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-blue-400" /> Operational Role
                </div>
                <p className="text-slate-200 leading-relaxed">{selectedNode.role}</p>
              </div>

              <div className="p-3 rounded-xl bg-red-950/25 border border-red-500/30">
                <div className="font-mono text-red-300 mb-1 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Scenario CIA &amp; Safety Impact
                </div>
                <p className="text-red-100 leading-relaxed">{selectedNode.ciaImpact}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-mono text-cyan-300 mb-1 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" /> Architectural &amp; IR Note
                </div>
                <p className="text-slate-300 leading-relaxed">{selectedNode.details}</p>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/30 text-[11px] text-blue-200 leading-relaxed">
            <strong>OT CIA Priority [1]:</strong> Human Safety → Integrity of Control System → Availability → Confidentiality.
          </div>
        </div>
      </div>
    </section>
  );
};
