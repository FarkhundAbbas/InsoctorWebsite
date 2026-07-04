import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, fadeInUp, scaleIn } from '../../utils/motion-registry';
import { 
  ShieldCheck, Shield, Lock, Activity, CheckCircle2, 
  Server, Cpu, Workflow, ArrowRight, XCircle, FileText,
  AlertTriangle, Power, Zap, CheckSquare
} from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';

const AutonomousResponse = ({ selectedScenario, governanceStatus, responseStatus, setResponseStatus, selectedAIMode }) => {
  // Mode-skipped state
  if (selectedAIMode === 'enrich_only' || selectedAIMode === 'ai_triage') {
    const modeName = selectedAIMode === 'enrich_only' ? 'Enrich Only' : 'AI Triage';
    const reason = selectedAIMode === 'enrich_only'
      ? 'No containment or response automation is allowed.'
      : 'AI Triage mode prepares investigation and recommendations but does not execute response actions.';
    return (
      <section id="autonomous-response" className="relative min-h-[50vh] w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-panel p-10 rounded-2xl border border-border/30 bg-background-secondary/30">
            <ShieldCheck className="w-10 h-10 text-text-secondary/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">Autonomous Response — Skipped</h3>
            <p className="text-sm text-text-secondary mb-4">This phase is not executed in {modeName} mode.</p>
            <p className="text-xs text-text-secondary/60">Reason: {reason}</p>
          </div>
        </div>
      </section>
    );
  }

  const [aiMessage, setAiMessage] = useState('Awaiting Execution Authorization');
  const [activeStep, setActiveStep] = useState(0);

  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;
  const phase3 = activeScenario?.scenarioData.phase3;
  const phase6 = activeScenario?.scenarioData.phase6;

  const executionSteps = [
    { id: 1, label: 'Governance Approval Verified' },
    { id: 2, label: 'Malicious Source Confirmed' },
    { id: 3, label: 'Containment Action Authorized' },
    { id: 4, label: 'Containment Control Applied' },
    { id: 5, label: 'Security Team Notified' },
    { id: 6, label: 'Investigation Timeline Updated' },
    { id: 7, label: 'Incident Marked Contained' },
    { id: 8, label: 'Case Closed' }
  ];

  const handleStartExecution = () => {
    setResponseStatus('started');
    setAiMessage('InSoctor AI is executing approved response actions.');

    setTimeout(() => {
      setResponseStatus('executing');
      
      let stepIndex = 0;
      const stepInterval = setInterval(() => {
        if (stepIndex < executionSteps.length) {
          setActiveStep(stepIndex + 1);
          stepIndex++;
        } else {
          clearInterval(stepInterval);
          setTimeout(() => {
            setResponseStatus('completed');
            setAiMessage('InSoctor AI completed the investigation lifecycle.');
          }, 1500);
        }
      }, 800); // 8 steps * 0.8s = 6.4s total execution
      
    }, 500);
  };

  return (
    <section id="autonomous-response" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          08
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        <InsoctorAIProtagonist 
          phase="Autonomous Response" 
          status={responseStatus === 'completed' ? 'Complete' : 'Executing'}
          message={aiMessage}
          positionVariant="top-right" 
        />
        
        {governanceStatus === 'approved' && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status={responseStatus === 'completed' ? 'contained' : 'approval_required'} 
              label={responseStatus === 'completed' ? 'Threat Contained' : 'Ready to Execute'}
              description={responseStatus === 'completed' ? 'Approved response completed.' : 'Awaiting execution trigger.'} 
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* Locked State */}
          {governanceStatus !== 'approved' || !activeScenario ? (
            <motion.div
              key="locked"
              {...dashboardTransition}
              className="mt-16 md:mt-8 w-full max-w-2xl"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-8 h-px bg-accent-primary" />
                <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 08</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                Awaiting Governance Approval
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                {governanceStatus === 'rejected' 
                  ? 'Execution was rejected by human governance. Cannot proceed.'
                  : 'Complete AI Governance in Phase 07 to authorize execution.'}
              </p>
              <div className="glass-panel p-6 rounded-xl border border-border/30 max-w-md backdrop-blur-xl opacity-50">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-2 h-2 rounded-full ${governanceStatus === 'rejected' ? 'bg-status-critical' : 'bg-status-warning animate-pulse'}`} />
                  <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">
                    {governanceStatus === 'rejected' ? 'Execution Blocked' : 'System Standby'}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
          {/* Unlocked / Initial State */}
          {governanceStatus === 'approved' && responseStatus === 'waiting' && (
            <motion.div
              key="input"
              {...dashboardTransition}
              className="w-full mt-16 md:mt-8 space-y-12"
            >
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-8 h-px bg-accent-primary" />
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 08</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">Autonomous Response</h2>
                <p className="text-text-secondary text-lg max-w-3xl">
                  InSoctor AI executes the approved response, stops the attack, and permanently closes the investigation loop without further human intervention.
                </p>
              </div>

              <div className="flex flex-col items-start mt-8">
                <motion.button 
                  whileHover={buttonHover.hover}
                  whileTap={buttonHover.tap}
                  onClick={handleStartExecution}
                  className="px-8 py-4 bg-status-success text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all flex items-center"
                >
                  <Power className="w-5 h-5 mr-3" />
                  Execute Containment Workflow
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Executing & Completed States */}
          {(responseStatus === 'started' || responseStatus === 'executing' || responseStatus === 'completed') && (
            <motion.div
              key="dashboard"
              {...fadeInUp}
              className="space-y-8 mt-16 md:mt-8"
            >
              {/* Header Texts */}
              <div className="mb-2">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-8 h-px bg-accent-primary" />
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 08</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">
                  {responseStatus === 'completed' ? 'Response Execution Complete' : 'Executing Response Workflow'}
                </h2>
              </div>

              {/* RESPONSE HERO PANEL */}
              {responseStatus === 'completed' && (
                <motion.div 
                  {...scaleIn}
                  className="glass-panel p-6 rounded-xl border border-status-success/50 bg-status-success/5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-status-success/10 blur-[50px] rounded-full pointer-events-none" />
                  <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                    <ShieldCheck className="w-5 h-5 text-status-success" />
                    Investigation & Containment Successful
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative z-10">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Threat Status</span>
                      <span className="text-xl font-bold text-status-success mt-1">Contained</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Source IP</span>
                      <span className="text-sm font-mono text-status-warning mt-2">{phase2.ipAddress}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Action</span>
                      <span className="text-sm font-bold text-text-primary mt-2">Executed</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Target</span>
                      <span className="text-sm font-bold text-text-primary mt-2 truncate">{phase1.asset}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Governance</span>
                      <span className="text-sm font-bold text-accent-primary mt-2">Approved</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Investigation</span>
                      <span className="text-lg font-bold text-status-success mt-1">Closed</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Grid: Visualizer & Timeline */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Controlled Containment Visual */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="glass-panel p-8 rounded-2xl border border-border/30 h-full flex flex-col justify-center items-center relative overflow-hidden bg-background-primary/50">
                    <h4 className="absolute top-6 left-6 text-[11px] font-bold text-text-secondary uppercase tracking-widest">Containment Operation</h4>
                    
                    <div className="flex items-center justify-between w-full max-w-md mt-8">
                      
                      {/* Malicious Source */}
                      <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-colors duration-700 ${responseStatus === 'completed' || activeStep >= 4 ? 'border-text-secondary/30 bg-panel text-text-secondary/50' : 'border-status-critical bg-status-critical/10 text-status-critical '}`}>
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] uppercase tracking-widest text-text-secondary font-mono mt-3 truncate w-24 text-center" title={phase2.ipAddress}>{phase2.ipAddress}</span>
                      </div>

                      {/* Connection Path */}
                      <div className="flex-1 px-4 relative flex items-center justify-center">
                        {/* Red Active Path (Before/During) */}
                        <div className={`h-px w-full absolute top-1/2 -translate-y-1/2 transition-opacity duration-500 ${responseStatus === 'completed' || activeStep >= 4 ? 'opacity-0' : 'opacity-100 bg-status-critical'}`}>
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-status-critical animate-ping" />
                        </div>
                        
                        {/* Cyan/Teal Blocked Path (After) */}
                        <div className={`h-px w-full absolute top-1/2 -translate-y-1/2 transition-opacity duration-500 ${responseStatus === 'completed' || activeStep >= 4 ? 'opacity-100 bg-accent-primary/30' : 'opacity-0'}`} />

                        {/* Containment Shield */}
                        <motion.div 
                          initial={{ scale: 0, opacity: 0 }}
                          animate={activeStep >= 4 || responseStatus === 'completed' ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                          className="relative z-10 bg-background-primary p-2 rounded-full"
                        >
                          <ShieldCheck className="w-8 h-8 text-status-success drop-" />
                        </motion.div>
                      </div>

                      {/* Target Asset */}
                      <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-colors duration-700 ${responseStatus === 'completed' || activeStep >= 4 ? 'border-status-success bg-status-success/10 text-status-success ' : 'border-accent-primary/50 bg-accent-primary/5 text-accent-primary'}`}>
                          <Server className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] uppercase tracking-widest text-text-secondary font-bold mt-3 text-center w-24 truncate" title={phase1.asset}>{phase1.asset}</span>
                      </div>
                    </div>

                    <div className="mt-12 text-center h-6">
                      <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-700 ${responseStatus === 'completed' || activeStep >= 4 ? 'text-status-success' : 'text-status-critical animate-pulse'}`}>
                        {responseStatus === 'completed' || activeStep >= 4 ? 'Threat Contained. Target Protected.' : 'Threat Signal Active. Execution Pending.'}
                      </span>
                    </div>

                  </div>
                </div>

                {/* Execution Timeline */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="glass-panel p-6 rounded-2xl border border-border/30 h-full">
                    <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6 flex items-center">
                      <Activity className="w-4 h-4 mr-2" />
                      Execution Workflow
                    </h4>
                    <div className="space-y-4">
                      {executionSteps.map((step, idx) => {
                        const isComplete = responseStatus === 'completed' || activeStep > idx;
                        const isExecuting = responseStatus !== 'completed' && activeStep === idx;
                        const isPending = responseStatus !== 'completed' && activeStep < idx;

                        return (
                          <div key={step.id} className={`flex items-center transition-all duration-300 ${isPending ? 'opacity-30' : 'opacity-100'}`}>
                            <div className="mr-4">
                              {isComplete ? (
                                <CheckCircle2 className="w-4 h-4 text-status-success" />
                              ) : isExecuting ? (
                                <div className="w-4 h-4 rounded-full border-2 border-accent-primary border-t-transparent animate-spin" />
                              ) : (
                                <div className="w-4 h-4 rounded-full border border-text-secondary/30" />
                              )}
                            </div>
                            <span className={`text-xs font-semibold ${isComplete ? 'text-text-primary' : isExecuting ? 'text-accent-primary' : 'text-text-secondary'}`}>
                              {step.id}. {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* POST-EXECUTION DASHBOARDS */}
              {responseStatus === 'completed' && (
                <motion.div
                  {...fadeInUp}
                  className="space-y-8"
                >
                  {/* Row 2: Execution Source & EDR Containment */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Execution Source Panel */}
                    <div className="glass-panel p-8 rounded-2xl border border-accent-primary/30 h-full flex flex-col justify-center bg-background-primary/50">
                      <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-6 flex items-center">
                        <Workflow className="w-4 h-4 mr-2" />
                        Execution Source
                      </h4>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                        <div className="col-span-2">
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Selected Playbook</span>
                          <span className="text-sm font-bold text-text-primary">{phase6.playbookName}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Generated Strategy</span>
                          <span className="text-sm font-bold text-text-primary">{phase6.steps.length} Actions</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Executed</span>
                          <span className="text-sm font-bold text-status-success">{phase6.steps.length - 1}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Approval Required</span>
                          <span className="text-sm font-bold text-status-warning">1</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Status</span>
                          <span className="text-sm font-bold text-status-success">Completed</span>
                        </div>
                      </div>
                    </div>

                    {/* EDR Containment Center */}
                    <div className="glass-panel p-8 rounded-2xl border border-status-success/30 h-full flex flex-col justify-center bg-status-success/5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-status-success/10 blur-[40px] rounded-full pointer-events-none" />
                      <h4 className="text-[11px] font-bold text-status-success uppercase tracking-widest mb-6 flex items-center relative z-10">
                        <ShieldCheck className="w-4 h-4 mr-2" />
                        EDR Containment Center
                      </h4>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-6 relative z-10">
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Target</span>
                          <span className="text-sm font-mono text-text-primary truncate max-w-[120px] block" title={phase1.asset}>{phase1.asset}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Containment Status</span>
                          <span className="text-sm font-bold text-status-success">Isolated</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Isolated By</span>
                          <span className="text-sm font-bold text-accent-primary">InSOCTOR AI</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Duration</span>
                          <span className="text-sm font-bold text-text-primary">2.3 Seconds</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Reason</span>
                          <span className="text-sm font-semibold text-text-primary">{phase1.threat} Activity</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Timeline</span>
                          <span className="text-sm font-bold text-status-success">Recorded</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Executive Post-Action Summary & Case Lifecycle */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    {/* Executive Post-Action Summary */}
                    <div className="glass-panel p-8 rounded-2xl border border-border/30 h-full">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6 flex items-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Executive Post-Action Summary
                      </h4>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-[11px] uppercase tracking-wider font-bold">
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Threat Type</span>
                          <span className="text-text-primary text-sm truncate ml-2 text-right">{phase3.mitreTactics[0].split(' - ')[1] || phase3.mitreTactics[0]}</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Target</span>
                          <span className="text-text-primary text-sm truncate ml-2 text-right">{phase1.asset}</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Containment</span>
                          <span className="text-status-success text-sm">Successful</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Business Impact</span>
                          <span className="text-status-success text-sm">None</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Assets Affected</span>
                          <span className="text-text-primary text-sm">1</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2">
                          <span className="text-text-secondary">Investigation Confidence</span>
                          <span className="text-status-success text-sm">99%</span>
                        </div>
                        <div className="flex justify-between border-b border-border/10 pb-2 col-span-2 bg-accent-primary/5 -mx-2 px-2 rounded">
                          <span className="text-accent-primary pt-1">Generated By</span>
                          <span className="text-accent-primary text-sm">InSOCTOR AI</span>
                        </div>
                      </div>
                    </div>

                    {/* Case Lifecycle */}
                    <div className="glass-panel p-8 rounded-2xl border border-border/30 h-full flex flex-col justify-center bg-background-primary/50">
                      <h4 className="text-[11px] font-bold text-text-primary uppercase tracking-widest mb-5 flex items-center">
                        <Activity className="w-4 h-4 mr-2 text-accent-primary" />
                        Case Lifecycle
                      </h4>
                      <p className="text-xs text-text-secondary mb-6 leading-relaxed">
                        The investigation lifecycle was automatically tracked and updated by InSOCTOR AI.
                      </p>
                      <ul className="space-y-4">
                        <li className="flex items-center text-xs">
                          <CheckCircle2 className="w-4 h-4 text-status-success mr-3" />
                          <span className="text-text-primary font-bold uppercase tracking-wider">Open</span>
                        </li>
                        <li className="flex items-center text-xs">
                          <CheckCircle2 className="w-4 h-4 text-status-success mr-3" />
                          <span className="text-text-primary font-bold uppercase tracking-wider">Investigating</span>
                        </li>
                        <li className="flex items-center text-xs">
                          <CheckCircle2 className="w-4 h-4 text-status-success mr-3" />
                          <span className="text-text-primary font-bold uppercase tracking-wider">Contained</span>
                        </li>
                        <li className="flex items-center text-xs">
                          <CheckCircle2 className="w-4 h-4 text-status-success mr-3" />
                          <span className="text-text-primary font-bold uppercase tracking-wider">Pending Validation</span>
                        </li>
                        <li className="flex items-center text-xs">
                          <CheckCircle2 className="w-4 h-4 text-status-success mr-3" />
                          <span className="text-status-success font-bold uppercase tracking-wider">Closed</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Audit Record Completion (Horizontal Strip) */}
                  <div className="glass-panel p-5 rounded-xl border border-border/20 overflow-x-auto scrollbar-hide">
                    <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-3">Immutable Lifecycle Audit Ledger</h4>
                    <div className="flex items-center gap-3 w-max">
                      {[
                        'Threat Detected', 'AI Triage Completed', 'Threat Intelligence Completed', 
                        'Attack Story Generated', 'Playbook Generated', 'Governance Approved', 
                        'Containment Executed', 'Investigation Closed'
                      ].map((entry, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className={`px-3 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wider whitespace-nowrap ${idx === 7 ? 'bg-status-success/10 border-status-success/30 text-status-success' : 'bg-panel border-border/30 text-text-secondary'}`}>
                            {entry}
                          </div>
                          {idx < 7 && <span className="text-border opacity-50">›</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Microcopy & Conclusion */}
                  <div className="pt-8 flex flex-col items-start border-t border-border/20 mt-8 mb-8">
                    <div className="pl-4 border-l-2 border-accent-primary/40">
                      <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                        <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> Manual incident response leaves the business exposed during the hours it takes to investigate.</p>
                        <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI executed the approved playbook, containing the threat and logging the audit trail.</p>
                        <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> Threat contained. Business protected. Investigation closed. Full lifecycle automation achieved.</p>
                      </div>
                    </div>
                  </div>



                </motion.div>
              )}

            </motion.div>
          )}
          </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AutonomousResponse;
