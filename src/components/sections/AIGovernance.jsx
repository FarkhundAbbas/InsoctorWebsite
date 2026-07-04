import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, fadeIn, fadeInUp, scaleIn } from '../../utils/motion-registry';
import { 
  ShieldAlert, ShieldCheck, ShieldX, CheckCircle2, 
  AlertTriangle, Lock, Users, Activity, FileText, Server, Workflow, FileSignature 
} from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const AIGovernance = ({ selectedScenario, playbookStatus, governanceStatus, setGovernanceStatus, selectedAIMode }) => {
  // Mode-skipped state
  if (selectedAIMode === 'enrich_only' || selectedAIMode === 'ai_triage') {
    const modeName = selectedAIMode === 'enrich_only' ? 'Enrich Only' : 'AI Triage';
    const reason = selectedAIMode === 'enrich_only'
      ? 'No containment or response automation is allowed.'
      : 'AI Triage mode prepares investigation and recommendations but does not execute response actions.';
    return (
      <section id="ai-governance" className="relative min-h-[50vh] w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-panel p-10 rounded-2xl border border-border/30 bg-background-secondary/30">
            <Lock className="w-10 h-10 text-text-secondary/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">AI Governance Review — Skipped</h3>
            <p className="text-sm text-text-secondary mb-4">This phase is not executed in {modeName} mode.</p>
            <p className="text-xs text-text-secondary/60">Reason: {reason}</p>
          </div>
        </div>
      </section>
    );
  }

  const [aiMessage, setAiMessage] = useState('Waiting for Playbook Configuration');

  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;
  const phase6 = activeScenario?.scenarioData.phase6;
  const phase7 = activeScenario?.scenarioData.phase7;

  const playbookActions = useMemo(() => {
    if (!phase6) return [];
    
    return [
      { name: 'Validate Source Reputation', risk: 'Low', type: 'Automated', approval: 'Not Required' },
      { name: 'Verify Asset Context', risk: 'Low', type: 'Automated', approval: 'Not Required' },
      { name: 'Confirm Threat Confidence', risk: 'Low', type: 'Automated', approval: 'Not Required' },
      { name: 'Generate Investigation Summary', risk: 'Low', type: 'Automated', approval: 'Not Required' },
      { name: 'Notify Security Team', risk: 'Low', type: 'Automated', approval: 'Not Required' },
      ...phase6.steps.map(step => ({
        name: step.title,
        risk: step.actionType === 'containment' ? 'High' : 'Low',
        type: step.actionType === 'containment' ? 'Governed' : 'Automated',
        approval: step.actionType === 'containment' ? 'Required' : 'Not Required'
      }))
    ];
  }, [phase6]);

  const handleStartGovernance = () => {
    setGovernanceStatus('started');
    setAiMessage('Scanning Workflow for High-Risk Actions...');

    setTimeout(() => {
      setGovernanceStatus('reviewing');
      
      const msgs = [
        'Evaluating Business Impact...',
        'Checking Asset Criticality...',
        'Applying Governance Policies...',
        'Classifying Execution Types...',
        'Routing for Human Approval...'
      ];
      
      let msgIndex = 0;
      const msgInterval = setInterval(() => {
        if (msgIndex < msgs.length) {
          setAiMessage(msgs[msgIndex]);
          msgIndex++;
        } else {
          clearInterval(msgInterval);
        }
      }, 1500);

      setTimeout(() => {
        setGovernanceStatus('pending_approval');
        setAiMessage('Governance Review Complete');
      }, (msgs.length * 1500) + 1000);
      
    }, 500);
  };

  const handleApprove = () => {
    setGovernanceStatus('approved');
  };

  const handleReject = () => {
    setGovernanceStatus('rejected');
  };

  return (
    <section id="ai-governance" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          07
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        <InsoctorAIProtagonist 
          phase="AI Governance" 
          status="Reviewing" 
          message="InSoctor AI is reviewing governance requirements before execution." 
          positionVariant="top-right" 
        />
        
        {playbookStatus === 'completed' && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="approval_required" 
              label="Approval Required"
              description="Governance review pending." 
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          
          {/* Locked State */}
          {playbookStatus !== 'completed' || !activeScenario ? (
            <motion.div
              key="locked"
              {...dashboardTransition}
              className="mt-16 md:mt-8 w-full max-w-2xl"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-8 h-px bg-accent-primary" />
                <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 07</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                Awaiting Playbook Generation
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                Complete the AI Playbook Builder in Phase 06 to unlock Governance Review.
              </p>
              <div className="glass-panel p-6 rounded-xl border border-border/30 max-w-md backdrop-blur-xl opacity-50">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-status-warning animate-pulse" />
                  <span className="text-sm font-medium text-text-secondary uppercase tracking-wider">System Standby</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
          {/* Unlocked / Initial State */}
          {playbookStatus === 'completed' && governanceStatus === 'waiting' && (
            <motion.div
              key="input"
              {...dashboardTransition}
              className="w-full mt-16 md:mt-8 space-y-12"
            >
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-8 h-px bg-accent-primary" />
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 07</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">AI Governance Review</h2>
                <p className="text-text-secondary text-lg max-w-3xl">
                  InSoctor AI pauses high-risk containment actions, identifies business-impacting operations, and mandates human approval before execution.
                </p>
              </div>

              <div className="flex flex-col items-start mt-8">
                <motion.button 
                  whileHover={buttonHover.hover}
                  whileTap={buttonHover.tap}
                  onClick={handleStartGovernance}
                  className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all flex items-center"
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Initiate Governance Scan
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Reviewing State (Animation) */}
          {(governanceStatus === 'started' || governanceStatus === 'reviewing') && (
            <motion.div
              key="reviewing"
              {...fadeIn}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 w-full max-w-3xl mx-auto"
            >
              <div className="glass-panel p-10 rounded-2xl border border-accent-primary/40 flex flex-col items-center justify-center w-full text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-primary to-transparent animate-pulse" />
                <ShieldAlert className="w-12 h-12 text-accent-primary mb-6 animate-bounce" style={{ animationDuration: '2s' }} />
                <h3 className="text-xl font-bold text-text-primary mb-2">{aiMessage}</h3>
                <p className="text-text-secondary">Applying zero-trust policies to generated workflow.</p>
                
                <div className="w-full max-w-md h-1.5 bg-background-primary/50 mt-8 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-accent-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 7.5, ease: "linear" }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Pending Approval & Decision Result States */}
          {(governanceStatus === 'pending_approval' || governanceStatus === 'approved' || governanceStatus === 'rejected') && (
            <motion.div
              key="dashboard"
              {...fadeInUp}
              className="space-y-8 mt-16 md:mt-8"
            >
              {/* Header Texts */}
              <div className="mb-2">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-8 h-px bg-accent-primary" />
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 07</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">AI Governance Review</h2>
              </div>

              {/* Main Trust Message */}
              <div className="py-6 border-l-4 border-accent-primary pl-6 bg-gradient-to-r from-accent-primary/5 to-transparent rounded-r-xl">
                <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Autonomous does not mean uncontrolled.</h3>
                <p className="text-lg text-text-secondary/90">
                  InSoctor AI pauses high-risk actions and routes them for human approval before execution.
                </p>
              </div>

              {/* Governance Hero Panel */}
              <div className="glass-panel p-6 rounded-xl border border-accent-primary/40 bg-accent-primary/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                  <Lock className="w-5 h-5 text-accent-primary" />
                  Governance Review Required
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-7 gap-4 relative z-10">
                  <div className="flex flex-col gap-1 col-span-2 md:col-span-2">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Selected Master Playbook</span>
                    <span className="text-sm font-bold text-text-primary mt-1">{phase6.playbookName}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Risk Level</span>
                    <span className={`text-lg font-bold ${phase1.risk === 'High' || phase1.risk === 'Critical' ? 'text-status-critical' : 'text-status-warning'}`}>{phase1.risk}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">AI Confidence</span>
                    <span className="text-lg font-bold text-status-success">99%</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Actions</span>
                    <span className="text-lg font-bold text-text-primary">{playbookActions.length}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Safe / Approval</span>
                    <span className="text-sm font-bold text-text-primary mt-1">
                      <span className="text-status-success">{playbookActions.filter(a => a.approval === 'Not Required').length}</span> / <span className="text-status-warning">{playbookActions.filter(a => a.approval === 'Required').length}</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
                    <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Decision</span>
                    <span className={`text-sm font-bold mt-1 ${governanceStatus === 'pending_approval' ? 'text-status-warning' : governanceStatus === 'approved' ? 'text-status-success' : 'text-status-critical'}`}>
                      {governanceStatus === 'pending_approval' ? 'Human Review Required' : governanceStatus === 'approved' ? 'Approved' : 'Rejected'}
                    </span>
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
                    { step: 'Playbook', state: 'COMPLETED' },
                    { step: 'Governance', state: governanceStatus === 'pending_approval' ? 'ACTIVE' : 'COMPLETED' },
                    { step: 'Response', state: governanceStatus === 'approved' ? 'READY' : governanceStatus === 'rejected' ? 'BLOCKED' : 'WAITING' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 flex-shrink-0">
                      <div className={`flex flex-col items-center justify-center min-w-[90px] p-2.5 rounded-lg border ${
                        item.state === 'ACTIVE' ? 'bg-accent-primary/10 border-accent-primary/40 ' : 
                        item.state === 'COMPLETED' ? 'bg-status-success/5 border-status-success/30' :
                        item.state === 'READY' ? 'bg-status-warning/10 border-status-warning/30 ' : 
                        item.state === 'BLOCKED' ? 'bg-status-critical/10 border-status-critical/30 ' :
                        'bg-background-primary/50 border-border/20 opacity-60'
                      }`}>
                        <span className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${
                          item.state === 'ACTIVE' ? 'text-accent-primary animate-pulse' : 
                          item.state === 'COMPLETED' ? 'text-status-success' :
                          item.state === 'READY' ? 'text-status-warning' : 
                          item.state === 'BLOCKED' ? 'text-status-critical' :
                          'text-text-secondary'
                        }`}>
                          {item.state}
                        </span>
                        <span className={`text-[11px] font-semibold text-center leading-tight ${item.state === 'ACTIVE' || item.state === 'COMPLETED' || item.state === 'BLOCKED' ? 'text-text-primary' : 'text-text-secondary'}`}>
                          {item.step}
                        </span>
                      </div>
                      {idx < 6 && <span className="text-border mx-1 opacity-40">›</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Two-Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* LEFT COLUMN: Classification, Policy, Reasoning */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  
                  {/* Action Classification Matrix */}
                  <div className="glass-panel p-6 rounded-2xl border border-border/30 bg-background-primary/50">
                    <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6 flex items-center">
                      <Workflow className="w-4 h-4 mr-2" />
                      Action Classification Matrix
                    </h4>
                    <div className="overflow-hidden rounded-lg border border-border/20">
                      <table className="w-full text-left text-[11px] md:text-xs">
                        <thead className="bg-background-secondary/80">
                          <tr className="border-b border-border/20">
                            <th className="px-4 py-3 font-bold text-text-secondary uppercase tracking-wider">Action</th>
                            <th className="px-4 py-3 font-bold text-text-secondary uppercase tracking-wider">Risk</th>
                            <th className="px-4 py-3 font-bold text-text-secondary uppercase tracking-wider hidden sm:table-cell">Execution Type</th>
                            <th className="px-4 py-3 font-bold text-text-secondary uppercase tracking-wider text-right">Approval</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10 bg-panel">
                          {playbookActions.map((action, idx) => (
                            <tr key={idx} className={`${action.risk === 'High' ? 'bg-status-warning/10 hover:bg-status-warning/20' : 'hover:bg-accent-primary/5'} transition-colors`}>
                              <td className="px-4 py-3 font-medium text-text-primary flex items-center">
                                {action.risk === 'High' && <AlertTriangle className="w-3.5 h-3.5 text-status-warning mr-2 shrink-0" />}
                                {action.name}
                              </td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${action.risk === 'High' ? 'bg-status-critical/20 text-status-critical' : 'bg-status-success/10 text-status-success'}`}>
                                  {action.risk}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-mono text-text-secondary hidden sm:table-cell">{action.type}</td>
                              <td className={`px-4 py-3 font-bold text-right ${action.approval === 'Required' ? 'text-status-warning' : 'text-text-secondary'}`}>
                                {action.approval}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Governance Policy Panel */}
                    <div className="glass-panel p-6 rounded-xl border border-border/30 h-full">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4 flex items-center">
                        <FileSignature className="w-3.5 h-3.5 mr-2" />
                        Governance Policy Applied
                      </h4>
                      <div className="space-y-3 bg-panel p-4 rounded-lg border border-border/20">
                        <div>
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Policy</span>
                          <span className="text-xs font-bold text-text-primary">{phase7.approvalPolicy}</span>
                        </div>
                        <div className="pt-2 border-t border-border/10">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Condition</span>
                          <span className="text-xs font-mono text-status-warning">Risk = {phase1.risk} AND Target = {phase1.asset}</span>
                        </div>
                        <div className="pt-2 border-t border-border/10">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Required Action</span>
                          <span className="text-xs font-bold text-accent-primary">{phase7.approverRole} Approval</span>
                        </div>
                        <div className="pt-2 border-t border-border/10">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest block mb-1">Execution Mode</span>
                          <span className="text-xs font-bold text-status-critical">Paused Until Approved</span>
                        </div>
                      </div>
                    </div>

                    {/* Why Approval is Required */}
                    <div className="glass-panel p-6 rounded-xl border border-status-warning/30 bg-status-warning/5 h-full">
                      <h4 className="text-[11px] font-bold text-status-warning uppercase tracking-widest mb-4 flex items-center">
                        <AlertTriangle className="w-3.5 h-3.5 mr-2" />
                        Why InSoctor AI Paused Execution
                      </h4>
                      <ul className="space-y-3">
                        <li className="flex items-start text-xs text-text-secondary font-medium">
                          <span className="text-status-warning mr-2 mt-0.5">•</span>
                          Blocking actions can affect legitimate business traffic
                        </li>
                        <li className="flex items-start text-xs text-text-secondary font-medium">
                          <span className="text-status-warning mr-2 mt-0.5">•</span>
                          Target environment involves {phase1.asset}
                        </li>
                        <li className="flex items-start text-xs text-text-secondary font-medium">
                          <span className="text-status-warning mr-2 mt-0.5">•</span>
                          Containment changes require auditability
                        </li>
                        <li className="flex items-start text-xs text-text-secondary font-medium">
                          <span className="text-status-warning mr-2 mt-0.5">•</span>
                          Governance policy requires human approval
                        </li>
                        <li className="flex items-start text-xs text-text-primary font-bold">
                          <span className="text-status-warning mr-2 mt-0.5">•</span>
                          Risk exceeds autonomous execution threshold
                        </li>
                      </ul>
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: Approval Hero Card & Audit Trail */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  
                  {/* APPROVAL HERO CARD (Main Visual Focus) */}
                  <motion.div 
                    {...scaleIn}
                    className={`glass-panel p-8 rounded-2xl border-2 relative overflow-hidden flex flex-col ${
                      governanceStatus === 'pending_approval' ? 'border-status-warning bg-background-primary' : 
                      governanceStatus === 'approved' ? 'border-status-success bg-status-success/5' : 
                      'border-status-critical bg-status-critical/5'
                    }`}
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 ${
                      governanceStatus === 'pending_approval' ? 'bg-status-warning' : 
                      governanceStatus === 'approved' ? 'bg-status-success' : 'bg-status-critical'
                    }`} />
                    
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-text-primary mb-1">Human Approval Required</h3>
                        <p className="text-sm font-mono text-text-secondary">Auth Protocol: 88-X-ALPHA</p>
                      </div>
                      <div className={`p-2 rounded-full ${
                        governanceStatus === 'pending_approval' ? 'bg-status-warning/20 text-status-warning' : 
                        governanceStatus === 'approved' ? 'bg-status-success/20 text-status-success' : 'bg-status-critical/20 text-status-critical'
                      }`}>
                        {governanceStatus === 'pending_approval' ? <AlertTriangle className="w-6 h-6" /> : 
                         governanceStatus === 'approved' ? <ShieldCheck className="w-6 h-6" /> : <ShieldX className="w-6 h-6" />}
                      </div>
                    </div>

                    <div className="bg-panel rounded-xl p-5 border border-border/30 space-y-4 mb-8">
                      <div className="flex justify-between items-center border-b border-border/10 pb-3">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Reviewer</span>
                        <div className="flex items-center text-sm font-semibold text-text-primary">
                          <Users className="w-4 h-4 mr-2 text-accent-primary" />
                          {phase7.approverRole}
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/10 pb-3">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Action Requiring Approval</span>
                        <span className="text-sm font-bold text-status-critical truncate ml-2 max-w-[200px]" title={playbookActions.find(a => a.approval === 'Required')?.name || 'Containment Action'}>{playbookActions.find(a => a.approval === 'Required')?.name || 'Containment Action'}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/10 pb-3">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Target</span>
                        <span className="text-sm font-mono text-status-warning">{phase2.ipAddress || 'External IP'}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/10 pb-3">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest">Approval Required</span>
                        <span className="text-sm font-bold text-status-warning">Yes</span>
                      </div>
                      <div className="pt-1">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest block mb-2">Reason</span>
                        <p className="text-xs text-text-primary/90 font-medium leading-relaxed bg-background-primary/50 p-3 rounded border border-border/10">
                          High-risk containment action affecting a sensitive {phase1.complianceContext} environment.
                        </p>
                      </div>
                    </div>

                    {governanceStatus === 'pending_approval' && (
                      <div className="mt-auto">
                        <span className="text-[11px] font-bold text-text-secondary uppercase tracking-widest block mb-4 text-center">Decision: Approve or Reject</span>
                        <div className="grid grid-cols-2 gap-4">
                          <motion.button
                            whileHover={buttonHover.hover}
                            whileTap={buttonHover.tap}
                            onClick={handleReject}
                            className="py-4 border border-status-critical/50 text-status-critical rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-status-critical/10 hover:transition-all"
                          >
                            Reject
                          </motion.button>
                          <motion.button
                            whileHover={buttonHover.hover}
                            whileTap={buttonHover.tap}
                            onClick={handleApprove}
                            className="py-4 bg-status-success text-background-primary rounded-xl font-bold uppercase tracking-wider text-sm hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all"
                          >
                            Approve
                          </motion.button>
                        </div>
                      </div>
                    )}

                    {governanceStatus === 'approved' && (
                      <div className="mt-auto text-center p-4 bg-status-success/10 border border-status-success/30 rounded-xl">
                        <h4 className="text-sm font-bold text-status-success uppercase tracking-widest mb-2">Governance Approved</h4>
                        <p className="text-xs text-text-primary font-medium">InSoctor AI is authorized to execute the approved response workflow.</p>
                      </div>
                    )}

                    {governanceStatus === 'rejected' && (
                      <div className="mt-auto text-center p-4 bg-status-critical/10 border border-status-critical/30 rounded-xl">
                        <h4 className="text-sm font-bold text-status-critical uppercase tracking-widest mb-2">Governance Rejected</h4>
                        <p className="text-xs text-text-primary font-medium">InSoctor AI has stopped containment execution and preserved the decision in the audit trail.</p>
                      </div>
                    )}
                  </motion.div>

                  {/* Audit Trail Panel */}
                  <div className="glass-panel p-6 rounded-xl border border-border/30 flex-1">
                    <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6 flex items-center">
                      <FileText className="w-4 h-4 mr-2" />
                      Audit Trail
                    </h4>
                    <div className="relative border-l-2 border-border/30 ml-2 py-2 space-y-7">
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-panel border-2 border-accent-primary" />
                        <span className="text-xs font-semibold text-text-primary block">Playbook Generated</span>
                      </div>
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-panel border-2 border-accent-primary" />
                        <span className="text-xs font-semibold text-text-primary block">Governance Review Started</span>
                      </div>
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-panel border-2 border-status-warning" />
                        <span className="text-xs font-semibold text-status-warning block">High-Risk Action Identified</span>
                      </div>
                      <div className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-panel border-2 border-accent-primary" />
                        <span className="text-xs font-semibold text-text-primary block">Approval Requested</span>
                      </div>
                      {governanceStatus !== 'pending_approval' && (
                        <motion.div {...fadeIn} className="relative pl-6">
                          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-panel border-2 border-accent-primary" />
                          <span className="text-xs font-semibold text-text-primary block">Decision Recorded</span>
                        </motion.div>
                      )}
                      {governanceStatus === 'approved' && (
                        <motion.div {...fadeIn} className="relative pl-6">
                          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-status-success border-2 border-background-primary" />
                          <span className="text-xs font-bold text-status-success block">Execution Authorized</span>
                        </motion.div>
                      )}
                      {governanceStatus === 'rejected' && (
                        <motion.div {...fadeIn} className="relative pl-6">
                          <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-status-critical border-2 border-background-primary" />
                          <span className="text-xs font-bold text-status-critical block">Execution Blocked</span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* BOTTOM SECTIONS: Value Panels */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                
                {/* Manual vs Governed AI Panel */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ungoverned */}
                  <div className="glass-panel p-6 rounded-xl border border-border/20 bg-background-secondary/30">
                    <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Ungoverned Automation</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start text-xs text-text-secondary font-medium">
                        <span className="text-status-critical mr-2 mt-0.5">✕</span> Executes risky actions automatically
                      </li>
                      <li className="flex items-start text-xs text-text-secondary font-medium">
                        <span className="text-status-critical mr-2 mt-0.5">✕</span> Can impact production systems
                      </li>
                      <li className="flex items-start text-xs text-text-secondary font-medium">
                        <span className="text-status-critical mr-2 mt-0.5">✕</span> Limited accountability
                      </li>
                      <li className="flex items-start text-xs text-text-secondary font-medium">
                        <span className="text-status-critical mr-2 mt-0.5">✕</span> Weak audit trail
                      </li>
                    </ul>
                  </div>

                  {/* Governed AI */}
                  <div className="glass-panel p-6 rounded-xl border border-accent-primary/40 bg-accent-primary/10 ">
                    <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4 flex items-center">
                      <Lock className="w-3.5 h-3.5 mr-2" />
                      InSoctor Governed AI
                    </h4>
                    <ul className="space-y-3 font-medium">
                      <li className="flex items-start text-xs text-text-primary">
                        <span className="text-accent-primary mr-2 mt-0.5">✓</span> Classifies action risk
                      </li>
                      <li className="flex items-start text-xs text-text-primary">
                        <span className="text-accent-primary mr-2 mt-0.5">✓</span> Requests human approval
                      </li>
                      <li className="flex items-start text-xs text-text-primary">
                        <span className="text-accent-primary mr-2 mt-0.5">✓</span> Preserves audit trail
                      </li>
                      <li className="flex items-start text-xs text-status-success font-bold">
                        <span className="text-status-success mr-2 mt-0.5">✓</span> Executes only authorized actions
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Executive Trust Panel */}
                <div className="glass-panel p-6 rounded-xl border border-border/20 bg-background-primary/50 flex flex-col justify-center">
                  <h4 className="text-[11px] font-bold text-text-primary uppercase tracking-widest mb-6 flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-2 text-accent-primary" />
                    Why This Matters
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-6">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">CISO</span>
                      <span className="text-xs font-semibold text-text-primary">Maintains control over high-impact actions</span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">SOC Manager</span>
                      <span className="text-xs font-semibold text-text-primary">Approves only what requires judgment</span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Analyst</span>
                      <span className="text-xs font-semibold text-text-primary">Avoids manual policy checks</span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Business</span>
                      <span className="text-xs font-bold text-accent-primary">Reduces risk from uncontrolled automation</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Microcopy & Primary CTA Block */}
              <div className="pt-8 flex flex-col items-start border-t border-border/20 mt-8">
                <div className="mb-8 pl-4 border-l-2 border-accent-primary/40">
                  <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                    <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> Ungoverned AI poses unacceptable risks to production environments.</p>
                    <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI applies Zero Trust governance, pausing high-risk actions for human review.</p>
                    <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> Total visibility and control. Autonomous does not mean uncontrolled.</p>
                  </div>
                </div>

                {governanceStatus === 'approved' && (
                  <ContinuePhaseCTA targetId="autonomous-response" label="Continue to Response Execution" />
                )}

                {governanceStatus === 'rejected' && (
                  <div className="glass-panel px-6 py-4 rounded-xl border border-status-critical/30 flex items-center bg-status-critical/5">
                    <ShieldX className="w-5 h-5 text-status-critical mr-3" />
                    <span className="text-sm font-bold text-status-critical uppercase tracking-widest">Workflow stopped by governance decision.</span>
                  </div>
                )}
                
                {governanceStatus === 'pending_approval' && (
                  <div className="flex items-center text-sm font-semibold text-status-warning bg-status-warning/10 px-4 py-2 rounded-lg border border-status-warning/20">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Please review the pending action in the approval card above.
                  </div>
                )}

              </div>

            </motion.div>
          )}
          </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default AIGovernance;
