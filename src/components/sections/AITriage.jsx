import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, fadeInUpSlight, buttonHover, scaleIn, successReveal } from '../../utils/motion-registry';
import { ShieldAlert, CheckCircle2, Brain } from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const AITriage = ({ selectedScenario, investigationStarted, triageStatus, setTriageStatus, selectedAIMode }) => {
  // Mode-skipped state
  if (selectedAIMode === 'enrich_only') {
    return (
      <section id="ai-triage" className="relative min-h-[50vh] w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-panel p-10 rounded-2xl border border-border/30 bg-background-secondary/30">
            <ShieldAlert className="w-10 h-10 text-text-secondary/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">AI Triage — Skipped</h3>
            <p className="text-sm text-text-secondary mb-4">This phase is not executed in Enrich Only mode.</p>
            <p className="text-xs text-text-secondary/60">Reason: No containment or response automation is allowed.</p>
          </div>
        </div>
      </section>
    );
  }

  const [stage, setStage] = useState('storm'); // storm | correlation | deduplication | case
  const [showResults, setShowResults] = useState(false);
  const [isTriageComplete, setIsTriageComplete] = useState(false);

  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;
  const phase3 = activeScenario?.scenarioData.phase3;

  const rawAlertCount = phase2 ? phase2.failedAttempts : 50;

  // Generate simulated alerts initially scattered
  const initialAlerts = Array.from({ length: Math.min(rawAlertCount, 50) }).map((_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const radius = 60 + Math.random() * 140;
    return {
      id: i,
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      rotation: Math.random() * 30 - 15,
      delay: Math.random() * 0.5
    };
  });

  const [alerts, setAlerts] = useState(initialAlerts);

  useEffect(() => {
    if (!investigationStarted) return;
    
    // Reset state if scenario changes
    setStage('storm');
    setShowResults(false);
    setAlerts(initialAlerts);
    if (triageStatus === 'case_created') setTriageStatus('waiting'); // Only reset if already created

    const startSequence = async () => {
      setTriageStatus('started');
      
      // Stage 2: Correlation begins (pulling inwards)
      setTimeout(() => {
        setStage('correlation');
        setTriageStatus('correlating');
        setAlerts(prevAlerts => prevAlerts.map(a => ({ 
          ...a, 
          x: Math.random() * 60 - 30, 
          y: Math.random() * 60 - 30, 
          rotation: Math.random() * 10 - 5 
        })));
      }, 3000);

      // Stage 3: Deduplication (merging into one point)
      setTimeout(() => {
        setStage('deduplication');
        setAlerts(prevAlerts => prevAlerts.map(a => ({ ...a, x: 0, y: 0, rotation: 0 })));
      }, 6500);

      // Stage 4: Master Case Created
      setTimeout(() => {
        setStage('case');
        setTriageStatus('case_created');
        setShowResults(true);
      }, 8500);
    };

    startSequence();
  }, [investigationStarted, setTriageStatus, selectedScenario]); // Add selectedScenario to dependency array

  return (
    <section id="ai-triage" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          03
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        
        <InsoctorAIProtagonist 
          phase="AI Triage" 
          status="Correlating" 
          message="InSoctor AI is analyzing and correlating security events." 
          positionVariant="top-right" 
        />
        
        {investigationStarted && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="correlated" 
              label="Threat Correlated"
              description="Duplicate alerts merged into a single investigation." 
            />
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mt-16 md:mt-8">
          
          {/* Left Column: Narrative */}
          <div className="flex-1 w-full lg:w-7/12 flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {!investigationStarted || !activeScenario ? (
                <motion.div
                  key="waiting"
                  {...dashboardTransition}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-8 h-px bg-accent-primary" />
                    <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 03</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                    Awaiting Threat Detection
                  </h2>
                  <p className="text-text-secondary text-lg mb-8">
                    Proceed from the Threat Detection phase to trigger AI autonomous triage.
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
                  key="active"
                  {...dashboardTransition}
                  className="w-full space-y-8"
                >
                  <div>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-8 h-px bg-accent-primary" />
                      <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 03</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">AI Triage</h2>
                    <p className="text-text-secondary text-lg">
                      InSoctor AI instantly correlates {rawAlertCount} duplicate alerts into 1 Offense and creates a single actionable Case.
                    </p>
                  </div>

                  {/* Triage Hero Panel */}
                  <div className="glass-panel p-6 rounded-xl border border-accent-primary/30 bg-accent-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                    <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                      <Brain className="w-5 h-5 text-accent-primary" />
                      AI Correlation Engine
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Raw Alerts</span>
                        <span className="text-xl font-bold text-text-primary">{rawAlertCount}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Duplicates</span>
                        <span className="text-xl font-bold text-status-warning">{rawAlertCount - 1}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Unique</span>
                        <span className="text-xl font-bold text-accent-primary">1</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Confidence</span>
                        <span className="text-xl font-bold text-status-success">99%</span>
                      </div>
                      <div className="flex flex-col gap-1 sm:col-span-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Result</span>
                        <span className="text-[11px] font-bold text-status-success bg-status-success/10 px-2 py-1 rounded inline-block w-fit mt-1 uppercase tracking-wider border border-status-success/20">1 Offense → 1 Case</span>
                      </div>
                    </div>
                  </div>

                  {/* Manual vs AI Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Traditional SOC */}
                    <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-primary/50 opacity-80">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Traditional SOC</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> {rawAlertCount} Alerts
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Manual Review
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Alert Fatigue
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Duplicate Investigations
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-critical" /> Slow Response
                        </li>
                      </ul>
                    </div>

                    {/* InSoctor AI */}
                    <div className="glass-panel p-5 rounded-xl border border-accent-primary/40 bg-accent-primary/10 ">
                      <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4">InSoctor AI</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary " /> 1 Offense Created
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary " /> 1 Case Created
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> Automatic Correlation
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> Noise Reduction
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> Unified Investigation
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-success" /> Immediate Prioritization
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* L1 & Business Impact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* L1 Automation Panel */}
                    <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/30">
                      <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">L1 Analyst Automation Impact</h4>
                      <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest">Alerts Reviewed</span>
                          <span className="text-sm font-semibold text-text-primary">{rawAlertCount}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest">Effort Saved</span>
                          <span className="text-sm font-bold text-status-success">98%</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest">Cases Created</span>
                          <span className="text-sm font-bold text-accent-primary">1</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-text-secondary uppercase tracking-widest">Manual Avoided</span>
                          <span className="text-sm font-semibold text-text-primary">{rawAlertCount - 1}</span>
                        </div>
                      </div>
                    </div>

                    {/* Business Impact Panel */}
                    <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/30">
                      <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Business Outcome</h4>
                      <ul className="space-y-3">
                        {[
                          'Reduced Alert Fatigue',
                          'Improved Analyst Efficiency',
                          'Faster Incident Investigation',
                          'Consistent Threat Prioritization'
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-status-success flex-shrink-0 mt-0.5 opacity-80" />
                            <span className="text-[13px] text-text-primary/90 leading-tight">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Investigation Timeline */}
                  <div className="bg-background-secondary/30 rounded-xl p-5 border border-border/20 max-w-4xl">
                    <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Investigation Progression</h4>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {[
                        { step: 'Threat Detection', state: 'COMPLETED' },
                        { step: 'AI Triage', state: 'ACTIVE' },
                        { step: 'Threat Intelligence', state: 'READY' },
                        { step: 'ASG', state: 'WAITING' },
                        { step: 'Playbook', state: 'WAITING' },
                        { step: 'Governance', state: 'WAITING' },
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

                  {/* Microcopy & CTA */}
                  <AnimatePresence>
                    {showResults && (
                      <motion.div {...fadeInUpSlight} className="pt-2">
                        <div className="mb-6 pl-4 border-l-2 border-accent-primary/40">
                          <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                            <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> {phase3.problem}</p>
                            <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> {phase3.aiAction}</p>
                            <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> {phase3.outcome}</p>
                          </div>
                        </div>

                        {!isTriageComplete ? (
                          <div className="flex flex-col items-start mt-8">
                            <motion.button 
                              whileHover={buttonHover.hover}
                              whileTap={buttonHover.tap}
                              onClick={() => setIsTriageComplete(true)}
                              className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all"
                            >
                              Start Threat Intelligence Enrichment
                            </motion.button>
                            <p className="mt-3 text-xs text-text-secondary max-w-sm">
                              Allow InSoctor AI to collect external intelligence, validate the threat, and increase investigation confidence.
                            </p>
                          </div>
                        ) : (
                          <div className="mt-8">
                            <ContinuePhaseCTA targetId="threat-intelligence" label="Continue to Threat Intelligence" />
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Visualization */}
          <div className="flex-1 w-full lg:w-5/12 flex flex-col justify-center items-center h-[500px] lg:h-auto lg:sticky lg:top-32">
            {investigationStarted && activeScenario && (
              <AnimatePresence mode="wait">
                {(stage === 'storm' || stage === 'correlation' || stage === 'deduplication') && (
                  <motion.div
                    key="alert-visual"
                    {...scaleIn}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={scaleIn.transition}
                    className="relative w-full h-[400px] flex items-center justify-center py-10"
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
                      <span className="text-[11px] text-status-critical font-bold uppercase tracking-widest bg-status-critical/10 border border-status-critical/30 px-4 py-1.5 rounded-full whitespace-nowrap">
                        {stage === 'storm' ? `${rawAlertCount} Events Detected` : stage === 'correlation' ? 'AI Correlation Active' : 'Deduplicating Events...'}
                      </span>
                    </div>

                    {/* Central Core (AI Engine) */}
                    {stage !== 'storm' && (
                      <motion.div 
                        {...scaleIn}
                        className="absolute w-48 h-48 rounded-full border border-accent-primary/20 flex items-center justify-center z-0"
                      >
                        <motion.div 
                          animate={{ rotate: 360 }} 
                          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-0 rounded-full border-2 border-dashed border-accent-primary/30"
                        />
                        <div className="w-20 h-20 rounded-full bg-accent-primary/10 blur-xl absolute" />
                        <Brain className="w-8 h-8 text-accent-primary opacity-50" />
                      </motion.div>
                    )}

                    {alerts.map((alert, idx) => (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ 
                          opacity: stage === 'deduplication' && idx > 0 ? 0 : 0.9, 
                          x: alert.x, 
                          y: alert.y,
                          rotate: alert.rotation,
                          scale: stage === 'deduplication' && idx === 0 ? 1.5 : 1
                        }}
                        transition={{ 
                          duration: stage === 'correlation' ? 2 : stage === 'deduplication' ? 1.5 : 0.8,
                          delay: stage === 'storm' ? alert.delay : 0,
                          type: "spring"
                        }}
                        className={`absolute w-36 p-2 rounded-lg border flex items-center gap-2 ${
                          idx === 0 && stage === 'deduplication' 
                            ? 'bg-accent-primary/20 border-accent-primary z-30 backdrop-blur-md' 
                            : 'bg-background-secondary/90 border-status-critical/40 z-10 backdrop-blur-sm'
                        }`}
                      >
                        <ShieldAlert className={`w-4 h-4 ${idx === 0 && stage === 'deduplication' ? 'text-accent-primary' : 'text-status-critical'}`} />
                        <div className="flex flex-col">
                          <span className={`text-[11px] font-bold uppercase tracking-wider truncate ${idx === 0 && stage === 'deduplication' ? 'text-text-primary' : 'text-status-critical'}`}>{phase2.primaryAlert}</span>
                          <span className="text-[11px] text-text-secondary font-mono mt-0.5 truncate">{phase2.ipAddress}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {stage === 'case' && (
                  <motion.div
                    key="master-case-visual"
                    {...successReveal}
                    className="relative w-full max-w-sm z-30 flex flex-col gap-6"
                  >
                    {/* Master Case Card */}
                    <div className="glass-panel p-6 rounded-2xl border border-accent-primary/50 bg-background-secondary/80 backdrop-blur-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                      
                      <div className="flex justify-between items-start mb-6 relative z-10">
                        <div>
                          <h3 className="text-xl font-bold text-text-primary mb-1.5">Master Investigation Case</h3>
                          <div className="flex gap-2">
                            <span className="text-[11px] font-mono font-bold text-accent-primary bg-accent-primary/10 border border-accent-primary/20 px-2 py-0.5 rounded ">{phase3.incidentId}</span>
                            <span className="text-[11px] font-mono font-bold text-accent-primary bg-accent-primary/10 border border-accent-primary/20 px-2 py-0.5 rounded ">CASE-2026-0001</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-y-5 gap-x-4 mb-5 border-b border-border/20 pb-5 relative z-10">
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Threat</span>
                          <span className="text-[13px] font-semibold text-text-primary">{phase1.threat}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Environment</span>
                          <span className="text-[13px] font-semibold text-text-primary">{activeScenario.title}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Affected Asset</span>
                          <span className="text-[13px] font-semibold text-text-primary">{phase1.asset}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Severity</span>
                          <span className="text-[13px] font-bold text-status-critical">{phase1.risk}</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Confidence</span>
                          <span className="text-[13px] font-bold text-status-success">99%</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">MITRE Context</span>
                          <span className="text-[13px] font-semibold text-text-primary">{phase3.mitreTactics[0]}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between relative z-10">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Status</span>
                        <span className="text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 bg-status-success/10 text-status-success rounded-full border border-status-success/30 ">
                          Ready for Enrichment
                        </span>
                      </div>
                    </div>

                    {/* Correlation Explanation Panel */}
                    <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/50 shadow-lg">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-[0.2em] mb-4">Why These Alerts Were Merged</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          'Same Source IP',
                          'Same Target Asset',
                          'Same Detection Pattern',
                          'Same Time Window',
                          'Behavioral Similarity',
                          'AI Threshold Met'
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-1.5 " />
                            <span className="text-[11px] text-text-primary/90 leading-tight">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* AI Reasoning Panel */}
                    <div className="glass-panel p-5 rounded-xl border border-accent-primary/30 bg-accent-primary/5 ">
                      <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                        <Brain className="w-4 h-4" /> AI Reasoning
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {phase3.mergeReason}
                      </p>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AITriage;
