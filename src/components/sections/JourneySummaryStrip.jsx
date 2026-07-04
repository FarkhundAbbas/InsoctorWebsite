import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scaleIn, fadeInUp } from '../../utils/motion-registry';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  FileText, 
  Workflow, 
  Lock, 
  Server,
  Building2,
  AlertTriangle,
  CheckSquare
} from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';

const JourneySummaryStrip = ({ responseStatus, selectedAIMode, selectedScenario }) => {
  // Only show when the entire simulation is complete
  if (responseStatus !== 'completed') return null;

  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase3 = activeScenario?.scenarioData.phase3;

  // Mode-specific timeline steps
  const autonomousSteps = [
    { label: 'Rule Configured', icon: Building2 },
    { label: 'Threat Detected', icon: AlertTriangle },
    { label: 'Alerts Correlated', icon: Activity },
    { label: 'Intelligence Enriched', icon: Cpu },
    { label: 'Attack Story Generated', icon: FileText },
    { label: 'Playbook Selected', icon: Workflow },
    { label: 'Governance Approved', icon: Lock },
    { label: 'Threat Contained', icon: ShieldCheck },
  ];

  const aiTriageSteps = [
    { label: 'Rule Configured', icon: Building2 },
    { label: 'Threat Detected', icon: AlertTriangle },
    { label: 'Alerts Correlated', icon: Activity },
    { label: 'Threat Enriched', icon: Cpu },
    { label: 'Attack Story Generated', icon: FileText },
    { label: 'Recommendations Prepared', icon: Workflow },
    { label: 'Human Review Required', icon: Lock },
  ];

  const enrichOnlySteps = [
    { label: 'Rule Configured', icon: Building2 },
    { label: 'Threat Detected', icon: AlertTriangle },
    { label: 'Artifacts Extracted', icon: Activity },
    { label: 'Threat Intel Enriched', icon: Cpu },
    { label: 'Executive Findings Generated', icon: FileText },
    { label: 'No Response Actions Executed', icon: ShieldCheck },
  ];

  const timelineSteps =
    selectedAIMode === 'enrich_only'
      ? enrichOnlySteps
      : selectedAIMode === 'ai_triage'
        ? aiTriageSteps
        : autonomousSteps;

  const valueBadges =
    selectedAIMode === 'enrich_only'
      ? ['Threat Intelligence Automated', 'Executive Findings Generated', 'Zero Manual Research']
      : selectedAIMode === 'ai_triage'
        ? ['L1 Work Automated', 'Threat Intelligence Automated', 'Reporting Automated', 'Recommendations Prepared']
        : ['L1 Work Automated', 'Threat Intelligence Automated', 'Reporting Automated', 'Playbook Creation Automated', 'Governed Response Preserved'];


  return (
    <section className="relative w-full py-24 border-b border-border/10 bg-background-primary/50 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-background-primary via-accent-primary/5 to-background-primary" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col gap-16">
        
        {/* Header Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4 tracking-tight">
            What Just Happened?
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            InSoctor AI completed the full investigation lifecycle with minimal human intervention.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Executive Summary Card (Left Column) */}
          <div className="lg:col-span-4 flex flex-col h-full">
            <div className="glass-panel p-8 rounded-2xl border border-accent-primary/30 h-full bg-gradient-to-br from-background-primary to-accent-primary/5 relative">
              <div className="absolute top-0 right-0 p-3 bg-accent-primary/10 rounded-bl-xl border-b border-l border-accent-primary/20">
                <CheckSquare className="w-5 h-5 text-accent-primary" />
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-6">Investigation Outcome</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-border/10 pb-3">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat</span>
                  <span className="text-sm font-semibold text-text-primary truncate ml-2 text-right">{phase3?.mitreTactics[0].split(' - ')[1] || phase3?.mitreTactics[0] || 'Threat'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/10 pb-3">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Target</span>
                  <span className="text-sm font-semibold text-text-primary flex items-center">
                    <Server className="w-3.5 h-3.5 mr-1.5 text-accent-primary" />
                    <span className="truncate max-w-[120px]">{phase1?.asset || 'Target Asset'}</span>
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-border/10 pb-3">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Industry</span>
                  <span className="text-sm font-semibold text-text-primary">{phase1?.industry || 'Industry'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/10 pb-3">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Confidence</span>
                  <span className="text-sm font-bold text-accent-primary">99%</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Result</span>
                  <span className="text-sm font-bold text-status-success flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-1.5" />
                    Contained
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Status</span>
                  <span className="text-sm font-bold text-text-primary">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Journey Timeline (Right Column) */}
          <div className="lg:col-span-8 flex flex-col h-full">
            <div className="glass-panel p-8 rounded-2xl border border-border/30 h-full flex flex-col justify-center bg-background-primary/50">
              <h3 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-8">Autonomous SOC Timeline</h3>
              
              {/* Desktop Horizontal Timeline */}
              <div className="hidden md:flex items-start justify-between relative w-full px-4">
                <div className="absolute top-5 left-8 right-8 h-px bg-accent-primary/20 z-0" />
                
                {timelineSteps.map((step, idx) => (
                  <motion.div 
                    key={idx}
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: idx * 0.1 }}
                    className="flex flex-col items-center relative z-10 w-24"
                  >
                    <div className="w-10 h-10 rounded-full bg-status-success/10 border border-status-success/40 flex items-center justify-center mb-3 text-status-success ">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold text-text-primary text-center leading-tight">
                      {step.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Vertical Timeline */}
              <div className="md:hidden flex flex-col space-y-6 relative pl-4">
                <div className="absolute top-4 bottom-4 left-9 w-px bg-accent-primary/20 z-0" />
                
                {timelineSteps.map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center relative z-10"
                  >
                    <div className="w-10 h-10 rounded-full bg-status-success/10 border border-status-success/40 flex items-center justify-center mr-4 text-status-success shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-text-primary">
                      {step.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Value Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {valueBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              {...scaleIn}
              transition={{ ...scaleIn.transition, delay: 0.6 + (idx * 0.1) }}
              className="px-4 py-2 bg-accent-primary/10 border border-accent-primary/30 rounded-full flex items-center shadow-sm"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-accent-primary mr-2" />
              <span className="text-[11px] font-bold text-text-primary uppercase tracking-wider">{badge}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default JourneySummaryStrip;
