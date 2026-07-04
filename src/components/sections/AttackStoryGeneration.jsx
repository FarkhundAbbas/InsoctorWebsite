import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, scaleIn, fadeInUp } from '../../utils/motion-registry';
import { FileText, CheckCircle2, ShieldAlert, Cpu, Users, Briefcase, Activity, Server, FileSignature, BookOpen } from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const AttackStoryGeneration = ({ selectedScenario, enrichmentStatus, asgStatus, setAsgStatus, selectedAIMode }) => {
  // Mode-skipped state
  if (selectedAIMode === 'enrich_only') {
    return (
      <section id="attack-story" className="relative min-h-[50vh] w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-panel p-10 rounded-2xl border border-border/30 bg-background-secondary/30">
            <FileText className="w-10 h-10 text-text-secondary/40 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">Attack Story Generation — Skipped</h3>
            <p className="text-sm text-text-secondary mb-4">This phase is not executed in Enrich Only mode.</p>
            <p className="text-xs text-text-secondary/60">Reason: No containment or response automation is allowed.</p>
          </div>
        </div>
      </section>
    );
  }

  const [aiMessage, setAiMessage] = useState('Waiting for Enriched Investigation');
  
  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;
  const phase3 = activeScenario?.scenarioData.phase3;
  const phase5 = activeScenario?.scenarioData.phase5;

  const handleStartASG = () => {
    setAsgStatus('started');
    setAiMessage('Reviewing Investigation Findings...');

    setTimeout(() => {
      setAsgStatus('generating');
      
      const msgs = [
        'Correlating Evidence...',
        'Building Attack Narrative...',
        'Translating Technical Data...',
        'Preparing Executive Summary...'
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
        setAsgStatus('completed');
        setAiMessage('Investigation Narrative Generated');
      }, (msgs.length * 1500) + 1000);
      
    }, 500);
  };

  return (
    <section id="attack-story" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          05
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        <InsoctorAIProtagonist 
          phase="Attack Story" 
          status="Writing" 
          message="InSoctor AI is generating an investigation narrative." 
          positionVariant="top-right" 
        />
        
        {enrichmentStatus === 'completed' && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="explained" 
              label="Threat Explained"
              description="Investigation findings converted into a human-readable story." 
            />
          </div>
        )}

        {/* Dynamic Content Area */}
        <AnimatePresence mode="wait">
          
          {/* Locked State */}
          {enrichmentStatus !== 'completed' || !activeScenario ? (
            <motion.div
              key="locked"
              {...dashboardTransition}
              className="mt-16 md:mt-8 w-full max-w-2xl"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-8 h-px bg-accent-primary" />
                <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 05</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                Awaiting Enriched Investigation
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                Complete Threat Intelligence Enrichment in Phase 04 to unlock Attack Story Generation.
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
                  <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 05</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">Attack Story Generation</h2>
                <p className="text-text-secondary text-lg max-w-3xl">
                  InSoctor AI translates 1,200+ technical data points into a clear, human-readable incident narrative for executives and analysts.
                </p>
              </div>

              {/* Waiting to Generate CTA */}
              {asgStatus === 'waiting' && (
                <div className="flex flex-col items-start mt-8">
                  <motion.button 
                    whileHover={buttonHover.hover}
                    whileTap={buttonHover.tap}
                    onClick={handleStartASG}
                    className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all"
                  >
                    Generate Investigation Story
                  </motion.button>
                </div>
              )}

              {/* Generating Animation */}
              {(asgStatus === 'started' || asgStatus === 'generating') && (
                <motion.div
                  {...scaleIn}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={scaleIn.transition}
                  className="glass-panel p-10 rounded-2xl border border-accent-primary/40 flex flex-col items-center justify-center max-w-2xl text-center "
                >
                  <FileSignature className="w-12 h-12 text-accent-primary mb-6 animate-pulse" />
                  <h3 className="text-xl font-bold text-text-primary mb-2">Analyzing Telemetry...</h3>
                  <p className="text-text-secondary">Transforming data points into human-readable narrative.</p>
                  
                  <div className="w-full max-w-md h-1 bg-background-primary/50 mt-8 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 6, ease: "linear" }}
                    />
                  </div>
                </motion.div>
              )}

              {/* Completed Report Dashboard */}
              {asgStatus === 'completed' && (
                <motion.div
                  {...fadeInUp}
                  className="space-y-8"
                >
                  {/* ASG Hero Panel */}
                  <div className="glass-panel p-6 rounded-xl border border-accent-primary/40 bg-accent-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                    <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                      <FileText className="w-5 h-5 text-accent-primary" />
                      AI Attack Story Generated
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Investigation Confidence</span>
                        <span className="text-xl font-bold text-status-success">99%</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Evidence Sources</span>
                        <span className="text-xl font-bold text-text-primary">4</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Correlated Events</span>
                        <span className="text-xl font-bold text-text-primary">{phase2.failedAttempts || 10}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Master Cases</span>
                        <span className="text-xl font-bold text-accent-primary">1</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Narrative Status</span>
                        <span className="text-lg font-bold text-status-success mt-1">Completed</span>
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
                        { step: 'Attack Story', state: 'ACTIVE' },
                        { step: 'Playbook', state: 'READY' },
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

                  {/* Main Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* LEFT COLUMN: Executive Summary & Details */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                      
                      {/* PRIMARY OUTPUT: Executive Investigation Summary */}
                      <div className="glass-panel p-8 rounded-2xl border border-accent-primary/50 bg-gradient-to-br from-background-primary to-accent-primary/5 relative">
                        <div className="absolute top-0 right-0 p-3 bg-accent-primary/10 rounded-bl-2xl border-b border-l border-accent-primary/20">
                          <BookOpen className="w-5 h-5 text-accent-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-text-primary mb-6">Executive Investigation Summary</h3>
                        
                        <div className="space-y-4 text-[15px] leading-relaxed text-text-primary/90 font-medium">
                          {phase5.executiveSummary.map((para, idx) => (
                            <p key={idx} className={idx === phase5.executiveSummary.length - 1 ? "border-l-4 border-status-critical pl-4 py-1 mt-6 text-text-primary font-bold" : (idx === 0 ? "" : "text-text-secondary")}>
                              {idx === 0 ? <strong className="text-text-primary">{para}</strong> : para}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Technical Findings Panel */}
                        <div className="glass-panel p-6 rounded-xl border border-border/30 bg-background-secondary/50">
                          <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-5">Technical Findings</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center border-b border-border/10 pb-2">
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest">Source</span>
                              <span className="text-[12px] font-mono text-text-primary truncate ml-2">{phase2.ipAddress}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border/10 pb-2">
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest">Target Asset</span>
                              <span className="text-[12px] font-semibold text-text-primary text-right ml-2">{phase1.asset}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border/10 pb-2">
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest">MITRE</span>
                              <span className="text-[12px] font-mono text-status-warning text-right ml-2">{phase3.mitreTactics[0].split(' - ')[1] || phase3.mitreTactics[0]}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border/10 pb-2">
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest">Threat Category</span>
                              <span className="text-[12px] font-semibold text-text-primary text-right ml-2">{phase1.threat}</span>
                            </div>
                            <div className="flex justify-between items-center pt-1">
                              <span className="text-[11px] text-text-secondary uppercase tracking-widest">Confidence</span>
                              <span className="text-[13px] font-bold text-status-success text-right ml-2">99%</span>
                            </div>
                          </div>
                        </div>

                        {/* AI Reasoning Panel */}
                        <div className="glass-panel p-6 rounded-xl border border-accent-primary/30 bg-accent-primary/5">
                          <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4 flex items-center">
                            <Cpu className="w-3.5 h-3.5 mr-2" />
                            AI Reasoning
                          </h4>
                          <p className="text-sm text-text-primary/90 leading-relaxed font-medium">
                            {phase5.storySummary}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* RIGHT COLUMN: Timeline & Evidence */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                      
                      {/* Vertical Attack Timeline */}
                      <div className="glass-panel p-6 rounded-xl border border-border/30 h-full">
                        <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-6">Attack Story Timeline</h4>
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-accent-primary before:to-border/20">
                          {[
                            { step: 'Threat Detected', icon: ShieldAlert },
                            { step: `${phase2.failedAttempts || 10} Events Generated`, icon: Activity },
                            { step: 'AI Correlation Performed', icon: Cpu },
                            { step: 'Threat Intelligence Enriched', icon: Server },
                            { step: 'Risk Validated', icon: CheckCircle2 },
                            { step: 'Investigation Story Generated', icon: FileText }
                          ].map((item, idx) => (
                            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                              <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-accent-primary bg-background-primary text-accent-primary shrink-0 z-10 mr-4 md:mr-0 md:mx-auto ">
                                <item.icon className="w-2.5 h-2.5" />
                              </div>
                              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-1.5rem)] glass-panel p-3 rounded-lg border border-border/20 shadow-sm md:text-right md:group-odd:text-left">
                                <span className="text-[11px] font-semibold text-text-primary">{item.step}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Evidence Panel */}
                      <div className="glass-panel p-6 rounded-xl border border-border/30">
                        <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Evidence Correlated</h4>
                        <div className="flex flex-wrap gap-2">
                          {[
                            phase2.primaryAlert,
                            'External Source',
                            phase3.mitreTactics[0].split(' - ')[1] || phase3.mitreTactics[0],
                            'Threat Intelligence Match',
                            'Target Asset Compromise'
                          ].map(chip => (
                            <span key={chip} className="px-2.5 py-1.5 bg-background-secondary border border-border/50 text-[11px] font-semibold uppercase tracking-wider text-text-secondary rounded-full flex items-center">
                              <span className="w-1 h-1 rounded-full bg-accent-primary/70 mr-1.5" />
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* BOTTOM SECTIONS: Value Panels */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                    
                    {/* Executive Value Panel */}
                    <div className="glass-panel p-6 rounded-xl border border-border/20 bg-background-primary/50">
                      <h4 className="text-[11px] font-bold text-text-primary uppercase tracking-widest mb-5 flex items-center">
                        <Briefcase className="w-4 h-4 mr-2 text-accent-primary" />
                        Why This Matters
                      </h4>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Executives</span>
                          <span className="text-xs font-semibold text-text-primary">Understand business risk immediately</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">SOC Analysts</span>
                          <span className="text-xs font-semibold text-text-primary">Receive investigation-ready context</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Managers</span>
                          <span className="text-xs font-semibold text-text-primary">Reduce investigation time</span>
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Security Teams</span>
                          <span className="text-xs font-semibold text-text-primary">Eliminate manual reporting effort</span>
                        </div>
                      </div>
                    </div>

                    {/* Manual vs AI Reporting */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Traditional SOC */}
                      <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/30">
                        <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Traditional SOC</h4>
                        <ul className="space-y-2">
                          <li className="flex items-start text-[11px] text-text-secondary">
                            <span className="text-status-warning mr-1.5 mt-0.5">•</span> Manual investigation notes
                          </li>
                          <li className="flex items-start text-[11px] text-text-secondary">
                            <span className="text-status-warning mr-1.5 mt-0.5">•</span> Manual screenshots
                          </li>
                          <li className="flex items-start text-[11px] text-text-secondary">
                            <span className="text-status-warning mr-1.5 mt-0.5">•</span> Manual report writing
                          </li>
                          <li className="flex items-start text-[11px] text-text-secondary">
                            <span className="text-status-warning mr-1.5 mt-0.5">•</span> Analyst-generated summaries
                          </li>
                          <li className="flex items-start text-[11px] text-text-secondary">
                            <span className="text-status-critical mr-1.5 mt-0.5">•</span> Delayed communication
                          </li>
                        </ul>
                      </div>

                      {/* InSoctor AI */}
                      <div className="glass-panel p-5 rounded-xl border border-accent-primary/40 bg-accent-primary/10 ">
                        <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4">InSoctor AI</h4>
                        <ul className="space-y-2 font-medium">
                          <li className="flex items-start text-[11px] text-text-primary">
                            <span className="text-accent-primary mr-1.5 mt-0.5">✓</span> Automatic narrative generation
                          </li>
                          <li className="flex items-start text-[11px] text-text-primary">
                            <span className="text-accent-primary mr-1.5 mt-0.5">✓</span> Executive-ready reporting
                          </li>
                          <li className="flex items-start text-[11px] text-text-primary">
                            <span className="text-accent-primary mr-1.5 mt-0.5">✓</span> Investigation timeline creation
                          </li>
                          <li className="flex items-start text-[11px] text-text-primary">
                            <span className="text-accent-primary mr-1.5 mt-0.5">✓</span> Evidence correlation
                          </li>
                          <li className="flex items-start text-[11px] text-text-primary">
                            <span className="text-status-success mr-1.5 mt-0.5">✓</span> Instant stakeholder communication
                          </li>
                        </ul>
                      </div>
                    </div>

                  </div>

                  {/* Microcopy & Primary CTA Block */}
                  <div className="pt-8 flex flex-col items-start border-t border-border/20 mt-8">
                    <div className="mb-8 pl-4 border-l-2 border-accent-primary/40">
                      <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                        <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> Analysts spend hours translating technical logs into executive summaries.</p>
                        <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI autonomously generates a comprehensive, human-readable Attack Story.</p>
                        <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> Zero manual reporting. Immediate cross-team understanding.</p>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-6">
                      <ContinuePhaseCTA targetId="ai-playbook" label="Continue to Playbook Builder" />
                      
                      {/* Generative CTA Box supplementing the standard continue */}
                      <div className="glass-panel p-4 rounded-lg border border-border/30 max-w-sm flex items-center">
                        <div className="w-10 h-10 rounded-full bg-background-secondary flex items-center justify-center mr-4 shrink-0">
                          <Cpu className="w-5 h-5 text-text-primary" />
                        </div>
                        <div>
                          <h5 className="text-[11px] font-bold uppercase tracking-wider text-text-primary mb-1">Generate AI Playbook</h5>
                          <p className="text-[11px] text-text-secondary leading-tight">Allow InSoctor AI to transform investigation findings into an executable response workflow.</p>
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

export default AttackStoryGeneration;
