import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, scaleIn, buttonHover } from '../../utils/motion-registry';
import {
  Shield,
  ShieldCheck,
  Target,
  Workflow,
  Cpu,
  CheckCircle2,
  XCircle,
  Zap,
  Lock,
  Activity,
  FileText,
  ChevronRight,
} from 'lucide-react';
import {
  WORKFORCE_MODES,
  MASTER_PLAYBOOKS,
  SELECTED_RULE,
  MITRE_MAPPING,
  RECOMMENDED_PLAYBOOK,
} from '../../registries/future-simulation-registry/workforceModes';

const AIGovernanceConfiguration = ({ selectedAIMode, setSelectedAIMode }) => {
  const modes = Object.values(WORKFORCE_MODES);
  const selectedModeData = WORKFORCE_MODES[selectedAIMode];

  return (
    <section
      id="ai-governance-configuration"
      className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10"
    >
      {/* Background Number */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          00
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-8 h-px bg-accent-primary" />
            <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">
              Pre-Incident Configuration
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">
            AI Governance Configuration
          </h2>
          <p className="text-text-secondary text-lg max-w-3xl">
            Configure how InSOCTOR AI should behave when a detection rule
            triggers.
          </p>
        </div>

        {/* ── ARCHITECTURE CHAIN ── */}
        <div className="space-y-8 mb-16">
          {/* Row 1: Rule + MITRE + Playbook */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Selected Detection Rule */}
            <div className="glass-panel p-6 rounded-2xl border border-border/30 bg-background-primary/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-status-critical/60 via-status-critical/20 to-transparent" />
              <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-5 flex items-center">
                <Target className="w-4 h-4 mr-2 text-status-critical" />
                Selected Detection Rule
              </h4>
              <div className="space-y-3">
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Rule Name
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {SELECTED_RULE.name}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Rule Source
                  </span>
                  <span className="text-sm font-semibold text-text-primary/80">
                    {SELECTED_RULE.source}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Mapped Behavior
                  </span>
                  <span className="text-sm font-semibold text-text-primary/80">
                    {SELECTED_RULE.mappedBehavior}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Rule Status
                  </span>
                  <span className="text-xs font-bold text-status-success uppercase tracking-wider bg-status-success/10 px-2 py-0.5 rounded">
                    {SELECTED_RULE.status}
                  </span>
                </div>
              </div>
            </div>

            {/* MITRE ATT&CK Mapping */}
            <div className="glass-panel p-6 rounded-2xl border border-accent-primary/30 bg-accent-primary/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-accent-primary/60 via-accent-primary/20 to-transparent" />
              <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-5 flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                MITRE ATT&CK Mapping
              </h4>
              <div className="space-y-3">
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Tactic
                  </span>
                  <span className="text-sm font-bold text-accent-primary">
                    {MITRE_MAPPING.tactic}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Technique
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {MITRE_MAPPING.technique}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Reason
                  </span>
                  <span className="text-xs text-text-primary/80 leading-relaxed">
                    {MITRE_MAPPING.reason}
                  </span>
                </div>
              </div>
            </div>

            {/* Recommended Master Playbook */}
            <div className="glass-panel p-6 rounded-2xl border border-status-success/30 bg-status-success/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-status-success/60 via-status-success/20 to-transparent" />
              <h4 className="text-[11px] font-bold text-status-success uppercase tracking-widest mb-5 flex items-center">
                <Workflow className="w-4 h-4 mr-2" />
                Recommended Master Playbook
              </h4>
              <div className="space-y-3">
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Playbook
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {RECOMMENDED_PLAYBOOK.name}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Status
                  </span>
                  <span className="text-xs font-bold text-status-success uppercase tracking-wider bg-status-success/10 px-2 py-0.5 rounded">
                    {RECOMMENDED_PLAYBOOK.status}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Reason
                  </span>
                  <span className="text-xs text-text-primary/80 leading-relaxed">
                    {RECOMMENDED_PLAYBOOK.reason}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Architecture Chain Visual */}
          <div className="flex items-center justify-center gap-3 py-2 overflow-x-auto scrollbar-hide">
            {[
              { label: 'Detection Rule', color: 'text-status-critical' },
              { label: 'MITRE Mapping', color: 'text-accent-primary' },
              { label: 'Master Playbook', color: 'text-status-success' },
              { label: 'AI Operating Mode', color: 'text-status-warning' },
            ].map((step, idx) => (
              <React.Fragment key={idx}>
                <div
                  className={`px-4 py-2 rounded-full border border-border/30 bg-background-secondary/50 text-[11px] font-bold uppercase tracking-widest ${step.color} whitespace-nowrap`}
                >
                  {step.label}
                </div>
                {idx < 3 && (
                  <ChevronRight className="w-4 h-4 text-text-secondary/40 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Master Playbook Library Compact Preview */}
          <div className="glass-panel p-6 rounded-xl border border-border/30 bg-background-primary/50">
            <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-3">
              Master Playbook Library
            </h4>
            <p className="text-[11px] text-text-secondary/80 leading-relaxed mb-5">
              InSOCTOR does not require one playbook per rule. Rules map to MITRE
              tactics, and tactics route to Master Playbooks. InSOCTOR AI then
              generates dynamic actions based on context.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {MASTER_PLAYBOOKS.map((playbook, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg border text-[11px] font-medium transition-colors ${
                    playbook.status === 'Selected'
                      ? 'bg-accent-primary/10 border-accent-primary/40 text-text-primary '
                      : 'bg-background-primary/50 border-border/20 text-text-primary/70 hover:bg-accent-primary/5'
                  }`}
                >
                  <span className="leading-tight pr-2">{playbook.label}</span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-widest shrink-0 ${
                      playbook.status === 'Selected'
                        ? 'text-accent-primary'
                        : 'text-text-secondary/40'
                    }`}
                  >
                    {playbook.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── AI OPERATING MODE SELECTION ── */}
        <div className="mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-8 h-px bg-status-warning" />
            <span className="text-status-warning text-sm font-semibold tracking-widest uppercase">
              Select AI Operating Mode
            </span>
          </div>
          <p className="text-text-secondary text-sm mb-8 max-w-2xl">
            Choose how InSOCTOR AI should respond when this detection rule
            triggers. AI executes only when Autonomous mode is selected and
            governance permits it.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {modes.map((mode) => {
              const isSelected = selectedAIMode === mode.id;
              return (
                <motion.div
                  key={mode.id}
                  {...scaleIn}
                  className={`glass-panel p-6 rounded-2xl border-2 transition-all duration-300 relative overflow-hidden flex flex-col ${
                    isSelected
                      ? 'border-accent-primary bg-accent-primary/5 '
                      : 'border-border/30 bg-background-primary/50 hover:border-border/60'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-accent-primary" />
                  )}

                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-text-primary">
                        {mode.label}
                      </h4>
                      <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">
                        {mode.role}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="p-1.5 rounded-full bg-accent-primary/20">
                        <CheckCircle2 className="w-5 h-5 text-accent-primary" />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-text-secondary leading-relaxed mb-5">
                    {mode.description}
                  </p>

                  {/* Includes */}
                  <div className="space-y-2 mb-4 flex-1">
                    {mode.includes.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start text-[11px] text-text-primary/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-2 mt-0.5 text-status-success shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                    {mode.excludes.map((item, idx) => (
                      <div
                        key={`ex-${idx}`}
                        className="flex items-start text-[11px] text-text-secondary/60"
                      >
                        <XCircle className="w-3.5 h-3.5 mr-2 mt-0.5 text-text-secondary/40 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Output */}
                  <div className="mb-5 pb-4 border-b border-border/20">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                      Output
                    </span>
                    <span className="text-xs font-bold text-text-primary">
                      {mode.output}
                    </span>
                  </div>

                  {/* Button */}
                  <motion.button
                    whileHover={buttonHover.hover}
                    whileTap={buttonHover.tap}
                    onClick={() => setSelectedAIMode(mode.id)}
                    className={`w-full py-3 rounded-lg font-bold uppercase tracking-wider text-xs transition-all ${
                      isSelected
                        ? 'bg-accent-primary text-background-primary shadow-[0_0_15px_rgba(57,198,224,0.3)]'
                        : 'bg-background-secondary/80 text-text-primary border border-border/40 hover:border-accent-primary/40'
                    }`}
                  >
                    {isSelected ? '✓ Selected' : mode.buttonLabel}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── SELECTED MODE SUMMARY ── */}
        <AnimatePresence>
          {selectedAIMode && (
            <motion.div
              key="mode-summary"
              {...fadeInUp}
              className="glass-panel p-8 rounded-2xl border border-accent-primary/30 bg-gradient-to-br from-background-primary to-accent-primary/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent-primary/10 blur-[60px] rounded-full pointer-events-none" />
              <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-6 flex items-center relative z-10">
                <Cpu className="w-4 h-4 mr-2" />
                Selected Configuration Summary
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative z-10">
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Selected AI Mode
                  </span>
                  <span className="text-sm font-bold text-accent-primary">
                    {selectedModeData.label}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Rule
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {SELECTED_RULE.name}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    MITRE
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {MITRE_MAPPING.tactic} / T1110
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Recommended Playbook
                  </span>
                  <span className="text-sm font-bold text-text-primary">
                    {RECOMMENDED_PLAYBOOK.name}
                  </span>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">
                    Runtime Behavior
                  </span>
                  <span className="text-xs font-semibold text-text-primary/80 leading-relaxed">
                    {selectedModeData.runtimeBehavior}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AIGovernanceConfiguration;
