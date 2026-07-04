import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, fadeIn, fadeInUpSlight, fadeInUp } from '../../utils/motion-registry';
import { 
  GitMerge, CheckCircle2, ShieldAlert, Cpu, 
  Workflow, Zap, Shield, AlertTriangle, PlayCircle, Clock, Settings, FileText 
} from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const PlaybookBuilder = ({ selectedScenario, asgStatus, playbookStatus, setPlaybookStatus, selectedAIMode }) => {
  // Mode-skipped state: enrich_only
  if (selectedAIMode === 'enrich_only') {
    return (
      <section id="ai-playbook" className="relative min-h-[50vh] w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-panel p-10 rounded-2xl border border-border/30 bg-background-secondary/30">
            <Workflow className="w-10 h-10 text-text-secondary/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">Playbook Builder — Skipped</h3>
            <p className="text-sm text-text-secondary mb-4">This phase is not executed in Enrich Only mode.</p>
            <p className="text-xs text-text-secondary/60">Reason: No containment or response automation is allowed.</p>
          </div>
        </div>
      </section>
    );
  }

  const [aiMessage, setAiMessage] = useState('Waiting for Attack Story');
  const [activeNodes, setActiveNodes] = useState([]);

  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase3 = activeScenario?.scenarioData.phase3;
  const phase6 = activeScenario?.scenarioData.phase6;

  const buildSequence = useMemo(() => {
    if (!phase6) return [];
    
    const baseSequence = [
      { id: 1, label: 'Validate Threat', type: 'condition' },
      { id: 2, label: 'Verify Reputation', type: 'condition' },
      { id: 3, label: 'Correlate Evidence', type: 'action' }
    ];

    const dynamicSequence = phase6.steps.map((step, idx) => ({
      id: 4 + idx,
      label: step.title,
      type: step.actionType === 'containment' ? 'enforcement' : step.actionType === 'remediation' ? 'action' : 'governance'
    }));

    return [
      ...baseSequence,
      ...dynamicSequence,
      { id: 4 + dynamicSequence.length, label: 'Request Approval', type: 'governance' },
      { id: 5 + dynamicSequence.length, label: 'Ready For Execution', type: 'trigger' }
    ];
  }, [phase6]);

  const handleStartPlaybook = () => {
    setPlaybookStatus('started');
    setAiMessage('InSoctor AI Analyzing Response Options...');

    setTimeout(() => {
      setPlaybookStatus('generating');
      
      const msgs = [
        'Translating Intent to Logic...',
        'Building Decision Trees...',
        'Inserting Governance Gates...',
        'Validating Workflow Logic...'
      ];
      
      let msgIndex = 0;
      const msgInterval = setInterval(() => {
        if (msgIndex < msgs.length) {
          setAiMessage(msgs[msgIndex]);
          msgIndex++;
        } else {
          clearInterval(msgInterval);
        }
      }, 1200);

      // Sequentially activate nodes
      buildSequence.forEach((node, index) => {
        setTimeout(() => {
          setActiveNodes(prev => [...prev, node.id]);
        }, 500 + (index * 600)); // Stagger node appearance faster
      });

      // Finish Sequence
      setTimeout(() => {
        setPlaybookStatus('completed');
        setAiMessage('Response Workflow Generated');
      }, 500 + (buildSequence.length * 600) + 1000);
      
    }, 500);
  };

  const getNodeColor = (type) => {
    switch(type) {
      case 'trigger': return 'border-status-success/50 bg-status-success/10 text-status-success';
      case 'action': return 'border-accent-primary/50 bg-accent-primary/10 text-accent-primary';
      case 'condition': return 'border-text-secondary/50 bg-background-primary text-text-primary';
      case 'governance': return 'border-status-warning/50 bg-status-warning/10 text-status-warning';
      case 'enforcement': return 'border-status-critical/50 bg-status-critical/10 text-status-critical';
      default: return 'border-border/50 bg-panel text-text-secondary';
    }
  };

  const playbookLibrary = [
    'Master Initial Access Response',
    'Master Execution Response',
    'Master Persistence Remediation',
    'Master Privilege Escalation Response',
    'Master Defense Evasion Response',
    'Master Discovery Triage',
    'Master Lateral Movement Mitigation',
    'Master Collection Mitigation',
    'Master C2 Mitigation',
    'Master Exfiltration Containment',
    'Master Impact Response',
    'Master Recon Triage',
    'Master Resource Development Block'
  ];

  // Ensure the selected playbook is in the library list for display
  const displayLibrary = [...playbookLibrary];
  if (phase6 && !displayLibrary.includes(phase6.playbookName)) {
    displayLibrary.push(phase6.playbookName);
  }

  return (
    <section id="ai-playbook" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          06
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        <InsoctorAIProtagonist 
          phase="Playbook Builder" 
          status="Building" 
          message="InSoctor AI is generating an autonomous response workflow." 
          positionVariant="top-right" 
        />
        
        {asgStatus === 'completed' && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="playbook_ready" 
              label="Response Planned"
              description="Response workflow generated." 
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* Locked State */}
          {asgStatus !== 'completed' || !activeScenario ? (
            <motion.div
              key="locked"
              {...dashboardTransition}
              className="mt-16 md:mt-8 w-full max-w-2xl"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-8 h-px bg-accent-primary" />
                <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 06</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                Awaiting Investigation Findings
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                Complete Attack Story Generation in Phase 05 to unlock the Playbook Builder.
              </p>
              <div className="glass-panel p-6 rounded-xl border border-border/30 max-w-md backdrop-blur-xl opacity-50">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse" />
                  <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">System Standby</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ready"
              {...dashboardTransition}
              className="w-full mt-16 md:mt-8 space-y-12"
            >
              {/* Header */}
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-8 h-px bg-accent-primary" />
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 06</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">AI Playbook Builder</h2>
                <p className="text-text-secondary text-lg max-w-3xl">
                  InSoctor AI selects the appropriate Master Playbook and generates the response strategy. Zero manual SOAR engineering required.
                </p>
              </div>

              {/* Waiting to Generate CTA */}
              {playbookStatus === 'waiting' && (
                <div className="flex flex-col items-start mt-8">
                  <motion.button 
                    whileHover={buttonHover.hover}
                    whileTap={buttonHover.tap}
                    onClick={handleStartPlaybook}
                    className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all flex items-center"
                  >
                    <Workflow className="w-5 h-5 mr-2" />
                    Auto-Generate Workflow
                  </motion.button>
                </div>
              )}

              {/* Generating Animation (Construction Visual) */}
              {(playbookStatus === 'started' || playbookStatus === 'generating') && (
                <motion.div
                  key="generating"
                  {...fadeIn}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 w-full max-w-4xl mx-auto"
                >
                  <h3 className="text-xl font-bold text-text-primary mb-2 flex items-center">
                    <Settings className="w-5 h-5 text-accent-primary mr-2 animate-spin" style={{ animationDuration: '3s' }} />
                    {aiMessage}
                  </h3>
                  <p className="text-text-secondary mb-12">Translating security intent into actionable logic...</p>

                  <div className="w-full relative min-h-[400px] flex flex-col items-center justify-start py-8">
                    {/* Vertical connecting line */}
                    <motion.div 
                      className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-accent-primary via-accent-primary/50 to-transparent "
                      initial={{ height: 0 }}
                      animate={{ height: '100%' }}
                      transition={{ duration: 5, ease: "linear" }}
                    />

                    <div className="flex flex-col gap-6 relative z-10 w-full max-w-sm">
                      {buildSequence.map((node, index) => (
                        <AnimatePresence key={node.id}>
                          {activeNodes.includes(node.id) && (
                            <motion.div
                              {...fadeInUpSlight}
                              className={`w-full glass-panel p-4 rounded-xl border ${getNodeColor(node.type)} flex items-center shadow-lg backdrop-blur-md relative`}
                            >
                              <div className="absolute top-1/2 -left-6 w-6 h-px bg-accent-primary/50 -translate-y-1/2" />
                              <div className={`w-8 h-8 rounded-full border flex items-center justify-center mr-4 text-xs font-bold ${getNodeColor(node.type)}`}>
                                {index + 1}
                              </div>
                              <div>
                                <span className="text-[11px] uppercase tracking-wider opacity-70 block mb-0.5 font-bold">Step {index + 1}</span>
                                <span className="text-sm font-semibold">{node.label}</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Output Dashboard State */}
              {playbookStatus === 'completed' && (
                <motion.div
                  key="completed"
                  {...fadeInUp}
                  className="space-y-8"
                >
                  {/* Playbook Hero Panel */}
                  <div className="glass-panel p-6 rounded-xl border border-accent-primary/40 bg-accent-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                    <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                      <Workflow className="w-5 h-5 text-accent-primary" />
                      AI Response Workflow Generated
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Investigation Confidence</span>
                        <span className="text-xl font-bold text-status-success">99%</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat Category</span>
                        <span className="text-sm font-bold text-text-primary mt-1">{phase3.mitreTactics[0].split(' - ')[1] || phase3.mitreTactics[0]}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Response Actions</span>
                        <span className="text-xl font-bold text-text-primary">{buildSequence.length}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Automation Coverage</span>
                        <span className="text-xl font-bold text-accent-primary">95%</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Governance Required</span>
                        <span className="text-sm font-bold text-status-warning mt-1">Yes</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Status</span>
                        <span className="text-lg font-bold text-status-success mt-1">Playbook Ready</span>
                      </div>
                    </div>
                  </div>

                  {/* Investigation Timeline Strip */}
                  <div className="bg-background-secondary/30 rounded-xl p-5 border border-border/20 max-w-4xl">
                    <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Investigation Progression Status</h4>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {[
                        { step: 'Threat Detection', state: 'COMPLETED' },
                        { step: 'AI Triage', state: 'COMPLETED' },
                        { step: 'Threat Intelligence', state: 'COMPLETED' },
                        { step: 'Attack Story', state: 'COMPLETED' },
                        { step: 'Playbook Builder', state: 'ACTIVE' },
                        { step: 'Governance', state: 'READY' },
                        { step: 'Response', state: 'WAITING' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 flex-shrink-0">
                          <div className={`flex flex-col items-center justify-center min-w-[90px] p-2.5 rounded-lg border ${
                            item.state === 'ACTIVE' ? 'bg-accent-primary/10 border-accent-primary/40 ' : 
                            item.state === 'COMPLETED' ? 'bg-status-success/5 border-status-success/30' :
                            item.state === 'READY' ? 'bg-status-warning/10 border-status-warning/30 ' : 
                            'bg-background-primary/50 border-border/20 opacity-60'
                          }`}>
                            <span className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${
                              item.state === 'ACTIVE' ? 'text-accent-primary animate-pulse' : 
                              item.state === 'COMPLETED' ? 'text-status-success' :
                              item.state === 'READY' ? 'text-status-warning' : 
                              'text-text-secondary'
                            }`}>
                              {item.state}
                            </span>
                            <span className={`text-[11px] font-semibold text-center leading-tight ${item.state === 'ACTIVE' || item.state === 'COMPLETED' ? 'text-text-primary' : 'text-text-secondary'}`}>
                              {item.step}
                            </span>
                          </div>
                          {idx < 6 && <span className="text-border mx-1 opacity-40">›</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Data Section: Core Visual & Output Card */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Architecture to Response Panel */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                      <div className="glass-panel p-6 rounded-2xl border border-border/30 h-full flex flex-col bg-background-primary/50 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 bg-background-secondary/50 rounded-bl-xl border-b border-l border-border/30">
                          <Zap className="w-4 h-4 text-accent-primary" />
                        </div>
                        <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6">Architecture → Response</h4>
                        
                        <div className="space-y-4 flex-1 flex flex-col justify-center relative">
                          <div className="absolute left-4 top-8 bottom-8 w-px bg-gradient-to-b from-text-secondary/20 via-accent-primary/50 to-text-secondary/20 z-0" />
                          
                          {/* Rule Detected */}
                          <div className="relative z-10 pl-10">
                            <div className="absolute left-[9px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-background-secondary border border-text-secondary" />
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold block mb-1">Rule Detected</span>
                            <div className="p-3 bg-panel border border-border/20 rounded-lg text-sm text-text-primary italic shadow-sm">
                              "{phase1.threat}"
                            </div>
                          </div>

                          {/* MITRE Mapping */}
                          <div className="relative z-10 pl-10 py-2">
                            <div className="absolute left-[9px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent-primary/20 border border-accent-primary " />
                            <span className="text-[11px] text-accent-primary uppercase tracking-widest font-bold block mb-1">MITRE Mapping</span>
                            <div className="p-3 bg-accent-primary/5 border border-accent-primary/30 rounded-lg text-sm font-semibold text-accent-primary truncate">
                              {phase3.mitreTactics[0]}
                            </div>
                          </div>

                          {/* Master Playbook Selected */}
                          <div className="relative z-10 pl-10">
                            <div className="absolute left-[9px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-status-success/20 border border-status-success " />
                            <span className="text-[11px] text-status-success uppercase tracking-widest font-bold block mb-1">Master Playbook Selected</span>
                            <div className="p-3 bg-status-success/5 border border-status-success/30 rounded-lg text-sm font-semibold text-status-success flex items-center leading-tight">
                              <Workflow className="w-4 h-4 mr-2 shrink-0" />
                              {phase6.playbookName}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Core Visual */}
                    <div className="lg:col-span-4 flex flex-col items-center justify-center">
                      <div className="w-full h-full glass-panel p-6 rounded-2xl border border-accent-primary/30 flex flex-col items-center justify-center space-y-4 bg-gradient-to-b from-background-primary to-accent-primary/5 ">
                        
                        <div className="flex flex-col items-center p-3 w-full bg-panel rounded-lg border border-border/20 shadow-sm relative group">
                          <FileText className="w-6 h-6 text-text-secondary mb-2" />
                          <span className="text-xs font-bold text-text-primary uppercase tracking-widest">Investigation Findings</span>
                        </div>
                        
                        <div className="w-px h-6 bg-accent-primary/50 relative">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-primary animate-ping" />
                        </div>

                        <div className="flex flex-col items-center p-4 w-full bg-accent-primary/10 rounded-xl border border-accent-primary ">
                          <Cpu className="w-8 h-8 text-accent-primary mb-2" />
                          <span className="text-sm font-bold text-text-primary uppercase tracking-widest">AI Decision Engine</span>
                        </div>

                        <div className="w-px h-6 bg-accent-primary/50 relative">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-primary animate-ping" style={{ animationDelay: '0.5s' }} />
                        </div>

                        <div className="flex flex-col items-center p-3 w-full bg-status-success/10 rounded-lg border border-status-success/30 shadow-sm">
                          <Workflow className="w-6 h-6 text-status-success mb-2" />
                          <span className="text-xs font-bold text-status-success uppercase tracking-widest">Response Workflow</span>
                        </div>

                      </div>
                    </div>

                    {/* Playbook Output Card */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                      <div className="glass-panel p-6 rounded-2xl border border-border/30 h-full bg-background-secondary/30 relative">
                        <h4 className="text-[11px] font-bold text-text-primary uppercase tracking-widest mb-6 flex items-center">
                          <CheckCircle2 className="w-4 h-4 mr-2 text-status-success" />
                          Generated Response Strategy
                        </h4>

                        <div className="space-y-4">
                          <div className="pb-3 border-b border-border/10">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Selected Master Playbook</span>
                            <span className="text-sm font-bold text-text-primary">{phase6.playbookName}</span>
                          </div>
                          <div className="pb-3 border-b border-border/10">
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Playbook Framework</span>
                            <span className="text-sm font-semibold text-accent-primary">MITRE Aligned</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 pb-3 border-b border-border/10">
                            <div>
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Risk Level</span>
                              <span className="text-sm font-bold text-status-critical">{phase1.risk}</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Generated Actions</span>
                              <span className="text-sm font-bold text-text-primary">{phase6.steps.length}</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Approval Required</span>
                              <span className="text-sm font-bold text-status-warning">Yes</span>
                            </div>
                            <div>
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Execution Mode</span>
                              <span className="text-sm font-semibold text-text-primary">Governed</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Mid Section Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Master Playbook Library Panel */}
                    <div className="glass-panel p-6 rounded-xl border border-border/30 h-full">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Master Playbook Library</h4>
                      <p className="text-[11px] text-text-secondary/80 leading-relaxed mb-5">
                        InSOCTOR does not require one playbook per rule. Detection rules are mapped to MITRE tactics, and each tactic routes to a Master Playbook. InSoctor AI then generates dynamic actions based on threat context, confidence, asset criticality, and environment.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {displayLibrary.map((playbook, idx) => {
                          const isSelected = playbook === phase6.playbookName;
                          return (
                          <div
                            key={idx}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-[11px] font-medium transition-colors ${
                              isSelected
                                ? 'bg-accent-primary/10 border-accent-primary/40 text-text-primary '
                                : 'bg-background-primary/50 border-border/20 text-text-primary/70 hover:bg-accent-primary/5'
                            }`}
                          >
                            <span className="leading-tight pr-2">{playbook}</span>
                            <span className={`text-[11px] font-bold uppercase tracking-widest shrink-0 ${
                              isSelected ? 'text-accent-primary' : 'text-text-secondary/40'
                            }`}>
                              {isSelected ? 'SELECTED' : 'Available'}
                            </span>
                          </div>
                        )})}
                      </div>
                    </div>

                    {/* AI Reasoning Panel & L1/L2 Automation */}
                    <div className="flex flex-col gap-6">
                      
                      {/* AI Reasoning */}
                      <div className="glass-panel p-6 rounded-xl border border-accent-primary/30 bg-accent-primary/5">
                        <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4 flex items-center">
                          <Cpu className="w-3.5 h-3.5 mr-2" />
                          Why This Playbook Was Generated
                        </h4>
                        <p className="text-[13px] text-text-primary/90 leading-relaxed font-medium">
                          Based on the detected technique ({phase3.mitreTactics[0].split(' - ')[0]}) mapped to the MITRE ATT&CK framework, InSoctor AI selected the {phase6.playbookName} and dynamically generated the most appropriate actions to contain the threat.
                        </p>
                      </div>

                      {/* L1/L2 Automation Panel */}
                      <div className="glass-panel p-6 rounded-xl border border-status-success/30 bg-status-success/5 h-full">
                        <h4 className="text-[11px] font-bold text-status-success uppercase tracking-widest mb-5 flex items-center">
                          <Zap className="w-3.5 h-3.5 mr-2" />
                          Automation Impact
                        </h4>
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                          <div>
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Workflow Creation Time</span>
                            <span className="text-xl font-bold text-text-primary">&lt; 5 Seconds</span>
                          </div>
                          <div>
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Manual Engineering Time</span>
                            <span className="text-xl font-bold text-text-secondary line-through">4–8 Hours</span>
                          </div>
                          <div>
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Actions Generated</span>
                            <span className="text-xl font-bold text-text-primary">{phase6.steps.length}</span>
                          </div>
                          <div>
                            <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Analyst Effort Saved</span>
                            <span className="text-xl font-bold text-status-success">95%</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Manual vs AI Panel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Traditional SOC */}
                    <div className="glass-panel p-6 rounded-xl border border-border/20 bg-background-secondary/30">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Traditional SOC</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start text-xs text-text-secondary">
                          <span className="text-status-warning mr-2 mt-0.5">•</span> Manual workflow design
                        </li>
                        <li className="flex items-start text-xs text-text-secondary">
                          <span className="text-status-warning mr-2 mt-0.5">•</span> SOAR engineering effort
                        </li>
                        <li className="flex items-start text-xs text-text-secondary">
                          <span className="text-status-warning mr-2 mt-0.5">•</span> Complex automation logic
                        </li>
                        <li className="flex items-start text-xs text-text-secondary">
                          <span className="text-status-critical mr-2 mt-0.5">•</span> Long deployment cycles
                        </li>
                        <li className="flex items-start text-xs text-text-secondary">
                          <span className="text-status-critical mr-2 mt-0.5">•</span> Workflow maintenance
                        </li>
                      </ul>
                    </div>

                    {/* InSoctor AI */}
                    <div className="glass-panel p-6 rounded-xl border border-accent-primary/40 bg-accent-primary/10 ">
                      <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4">InSoctor AI</h4>
                      <ul className="space-y-3 font-medium">
                        <li className="flex items-start text-xs text-text-primary">
                          <span className="text-accent-primary mr-2 mt-0.5">✓</span> Automatic workflow creation
                        </li>
                        <li className="flex items-start text-xs text-text-primary">
                          <span className="text-accent-primary mr-2 mt-0.5">✓</span> Prompt-driven automation
                        </li>
                        <li className="flex items-start text-xs text-text-primary">
                          <span className="text-accent-primary mr-2 mt-0.5">✓</span> Instant response design
                        </li>
                        <li className="flex items-start text-xs text-text-primary">
                          <span className="text-accent-primary mr-2 mt-0.5">✓</span> Governed execution
                        </li>
                        <li className="flex items-start text-xs text-status-success">
                          <span className="text-status-success mr-2 mt-0.5">✓</span> Ready within seconds
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Microcopy & Primary CTA Block */}
                  <div className="pt-8 flex flex-col items-start border-t border-border/20 mt-8">
                    <div className="mb-8 pl-4 border-l-2 border-accent-primary/40">
                      <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                        <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> SOAR engineering requires 4-8 hours of manual playbook creation per threat type.</p>
                        <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI dynamically selects the correct Master Playbook and generates the appropriate actions.</p>
                        <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> Ready to execute in seconds. Complete automation without the engineering overhead.</p>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <ContinuePhaseCTA targetId="ai-governance" label="Continue to Governance Review" />
                      
                      {/* Generative CTA Box supplementing the standard continue */}
                      <div className="glass-panel p-4 rounded-lg border border-border/30 max-w-sm flex items-center bg-background-secondary/50">
                        <div className="w-10 h-10 rounded-full bg-panel flex items-center justify-center mr-4 shrink-0">
                          <Shield className="w-5 h-5 text-status-warning" />
                        </div>
                        <div>
                          <h5 className="text-[11px] font-bold uppercase tracking-wider text-text-primary mb-1">Start AI Governance Review</h5>
                          <p className="text-[11px] text-text-secondary leading-tight">Allow InSoctor AI to classify actions, identify high-risk operations, and prepare governance controls.</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default PlaybookBuilder;
