import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardTransition, buttonHover, scaleIn } from '../../utils/motion-registry';
import { Network, Database, CheckCircle2, ShieldAlert, Activity, Search, Globe, Shield } from 'lucide-react';
import { attackScenarios } from '../../registries/future-simulation-registry/threat-engine/attackScenarios';
import InsoctorAIProtagonist from '../common/InsoctorAIProtagonist';
import ThreatSignalToken from '../common/ThreatSignalToken';
import ContinuePhaseCTA from '../common/ContinuePhaseCTA';

const ThreatIntelligence = ({ selectedScenario, triageStatus, enrichmentStatus, setEnrichmentStatus }) => {
  const [aiMessage, setAiMessage] = useState('Investigation Awaiting Intelligence');
  const [confidence, setConfidence] = useState(97);
  
  const activeScenario = attackScenarios.find((s) => s.id === selectedScenario);
  const phase1 = activeScenario?.scenarioData.phase1;
  const phase2 = activeScenario?.scenarioData.phase2;
  const phase3 = activeScenario?.scenarioData.phase3;
  const phase4 = activeScenario?.scenarioData.phase4;

  const sources = [
    { id: 'rep', name: 'Reputation Database', icon: Globe },
    { id: 'abuse', name: 'Abuse Intelligence Feed', icon: Activity },
    { id: 'ioc', name: 'IOC Repository', icon: Database },
    { id: 'research', name: 'Threat Research Feed', icon: Search }
  ];

  const [activeSources, setActiveSources] = useState(sources.map(s => ({ ...s, status: 'waiting' })));

  const handleStartEnrichment = () => {
    setEnrichmentStatus('started');
    setAiMessage('InSoctor AI Enriching Investigation');

    setTimeout(() => {
      setEnrichmentStatus('collecting');
      
      const msgs = [
        'Collecting Threat Intelligence...',
        'Analyzing Reputation Sources...',
        'Reviewing Known Indicators...',
        'Correlating Intelligence Data...',
        'Calculating Threat Confidence...'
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

      sources.forEach((source, index) => {
        setTimeout(() => {
          setActiveSources(prev => prev.map(s => s.id === source.id ? { ...s, status: 'collecting' } : s));
          
          setTimeout(() => {
            setActiveSources(prev => prev.map(s => s.id === source.id ? { ...s, status: 'completed' } : s));
          }, 1500);
          
        }, index * 1000); 
      });

      setTimeout(() => {
        setEnrichmentStatus('completed');
        setAiMessage('Investigation Intelligence Ready');
        
        let currentConf = 97;
        const confInterval = setInterval(() => {
          currentConf += 1;
          setConfidence(currentConf);
          if (currentConf >= 99) clearInterval(confInterval);
        }, 500);

      }, (sources.length * 1000) + 2000);
      
    }, 500);
  };

  return (
    <section id="threat-intelligence" className="relative min-h-screen w-full flex items-center justify-center py-24 overflow-hidden border-b border-border/10">
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <span className="text-text-secondary/5 font-bold text-[150px] md:text-[250px] select-none tracking-tighter">
          04
        </span>
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-transparent via-background-primary/50 to-background-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex flex-col justify-center min-h-[60vh]">
        <InsoctorAIProtagonist 
          phase="Threat Intelligence" 
          status="Enriching" 
          message="InSoctor AI is querying external threat intelligence networks." 
          positionVariant="top-right" 
        />

        {triageStatus === 'case_created' && (
          <div className="absolute top-0 right-0 lg:static lg:mb-8 flex justify-end lg:justify-start pointer-events-none z-30">
            <ThreatSignalToken 
              status="enriched" 
              label="Threat Enriched"
              description="Intelligence sources analyzed." 
            />
          </div>
        )}

        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mt-16 md:mt-8">
          
          {/* Left Column: Narrative & Action */}
          <div className="flex-1 w-full lg:w-7/12 flex flex-col gap-8">
            <AnimatePresence mode="wait">
              {triageStatus !== 'case_created' || !activeScenario ? (
                <motion.div
                  key="locked"
                  {...dashboardTransition}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-8 h-px bg-accent-primary" />
                    <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 04</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 opacity-50">
                    Awaiting Triage Completion
                  </h2>
                  <p className="text-text-secondary text-lg mb-8">
                    Complete AI Triage in Phase 03 to unlock Intelligence Enrichment.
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
                  className="w-full space-y-8"
                >
                  <div>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-8 h-px bg-accent-primary" />
                      <span className="text-accent-primary text-sm font-semibold tracking-widest uppercase">Phase 04</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">Threat Intelligence Enrichment</h2>
                    <p className="text-text-secondary text-lg">
                      InSoctor AI queries external OSINT databases and calculates a final threat confidence score, eliminating manual research.
                    </p>
                  </div>

                  {/* Intelligence Hero Panel */}
                  <div className="glass-panel p-6 rounded-xl border border-accent-primary/30 bg-accent-primary/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                    <h3 className="text-lg font-bold text-text-primary mb-5 flex items-center gap-2 relative z-10">
                      <Network className="w-5 h-5 text-accent-primary" />
                      Threat Intelligence Aggregator
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Sources Queried</span>
                        <span className="text-xl font-bold text-text-primary">4</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Data Points</span>
                        <span className="text-xl font-bold text-text-primary">1,200+</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Intel Source</span>
                        <span className="text-[13px] font-bold text-status-warning leading-tight mt-1">{phase4.enrichmentSource}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest font-bold">Final Confidence</span>
                        <span className="text-xl font-bold text-status-success">{enrichmentStatus === 'completed' ? '99%' : 'Calculating...'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Manual vs AI Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Traditional SOC */}
                    <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-primary/50 opacity-80">
                      <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-4">Traditional OSINT</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Manual Lookups
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Multiple Browser Tabs
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-warning" /> Slower Triage
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-critical" /> Context Switching
                        </li>
                      </ul>
                    </div>

                    {/* InSoctor AI */}
                    <div className="glass-panel p-5 rounded-xl border border-accent-primary/40 bg-accent-primary/10 ">
                      <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-widest mb-4">InSoctor AI Enrichment</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary " /> API-Driven Aggregation
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> Instant Correlation
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" /> Automated Risk Scoring
                        </li>
                        <li className="flex items-center gap-2 text-[13px] text-text-primary font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-success" /> Unified Context
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Analyst Automation Impact Panel */}
                  <div className="glass-panel p-5 rounded-xl border border-border/20 bg-background-secondary/30">
                    <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">L2 Analyst Automation Impact</h4>
                    <div className="grid grid-cols-3 gap-y-4 gap-x-2">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest">Manual Effort</span>
                        <span className="text-sm font-semibold text-text-primary">~45 mins</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest">AI Enrichment</span>
                        <span className="text-sm font-bold text-status-success">&lt; 3 seconds</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] text-text-secondary uppercase tracking-widest">Context Gathered</span>
                        <span className="text-sm font-bold text-accent-primary">100%</span>
                      </div>
                    </div>
                  </div>

                  {/* Investigation Timeline */}
                  <div className="bg-background-secondary/30 rounded-xl p-5 border border-border/20 max-w-4xl">
                    <h4 className="text-[11px] text-text-secondary uppercase tracking-[0.2em] font-bold mb-4">Investigation Progression</h4>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {[
                        { step: 'Threat Detection', state: 'COMPLETED' },
                        { step: 'AI Triage', state: 'COMPLETED' },
                        { step: 'Threat Intelligence', state: 'ACTIVE' },
                        { step: 'ASG', state: 'READY' },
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
                  <div className="pt-2">
                    <div className="mb-6 pl-4 border-l-2 border-accent-primary/40">
                      <div className="text-sm leading-relaxed max-w-2xl space-y-2">
                        <p><strong className="text-text-secondary font-bold uppercase tracking-wider text-[11px] block">Problem</strong> Analysts waste 45+ minutes manually querying multiple OSINT portals.</p>
                        <p><strong className="text-accent-primary font-bold uppercase tracking-wider text-[11px] block">AI Action</strong> InSoctor AI instantly aggregates 4 threat feeds and elevates confidence to 99%.</p>
                        <p><strong className="text-status-success font-bold uppercase tracking-wider text-[11px] block">Outcome</strong> No analyst opened external tools. Context is immediately available.</p>
                      </div>
                    </div>

                    {enrichmentStatus === 'waiting' && (
                      <div className="flex flex-col items-start mt-8">
                        <motion.button 
                          whileHover={buttonHover.hover}
                          whileTap={buttonHover.tap}
                          onClick={handleStartEnrichment}
                          className="px-8 py-3.5 bg-accent-primary text-background-primary rounded-lg font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(57,198,224,0.3)] hover:shadow-[0_0_25px_rgba(57,198,224,0.5)] transition-all"
                        >
                          Start Intelligence Enrichment
                        </motion.button>
                      </div>
                    )}
                    
                    <AnimatePresence>
                      {enrichmentStatus === 'completed' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
                          <ContinuePhaseCTA targetId="attack-story" label="Continue to Attack Story" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Interactive Visualization */}
          <div className="flex-1 w-full lg:w-5/12 flex flex-col justify-center items-center h-[600px] lg:h-auto lg:sticky lg:top-32">
            <AnimatePresence>
              {triageStatus === 'case_created' && activeScenario && (
                <motion.div
                  {...scaleIn}
                  className="w-full max-w-sm relative flex flex-col items-center py-10"
                >
                  
                  {/* Intelligence Sources Network */}
                  <div className="relative mb-12 w-full max-w-xs grid grid-cols-2 gap-6 z-10">
                    
                    {/* Connection flow lines to center */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                       <path d="M 40,40 Q 80,120 160,160" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                       <path d="M 280,40 Q 240,120 160,160" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                       <path d="M 40,140 Q 80,140 160,160" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                       <path d="M 280,140 Q 240,140 160,160" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    </svg>

                    {activeSources.map((src, i) => {
                      const Icon = src.icon;
                      return (
                      <div key={src.id} className="relative flex justify-center">
                        <div className={`relative z-10 glass-panel p-4 rounded-xl border transition-all duration-500 flex flex-col items-center text-center w-full max-w-[140px] ${
                          src.status === 'completed' ? 'border-accent-primary/50 bg-accent-primary/5 ' :
                          src.status === 'collecting' ? 'border-accent-primary animate-pulse ' :
                          'border-border/20 bg-background-secondary/80 opacity-60'
                        }`}>
                          <Icon className={`w-5 h-5 mb-2 ${src.status === 'completed' ? 'text-accent-primary' : 'text-text-secondary'}`} />
                          <span className="text-[11px] font-bold text-text-primary uppercase tracking-widest">{src.name}</span>
                          <span className="text-[11px] text-text-secondary mt-1 bg-background-primary/50 px-2 py-0.5 rounded border border-border/10">
                            {src.status === 'waiting' && 'Standby'}
                            {src.status === 'collecting' && 'Querying...'}
                            {src.status === 'completed' && 'Data Correlated'}
                          </span>
                        </div>
                      </div>
                    )})}
                  </div>

                  {/* Flow animation into Master Case */}
                  <div className="relative w-full h-16 flex justify-center items-center -mt-8 mb-4 z-0">
                    <div className="absolute top-0 w-px h-full bg-gradient-to-b from-accent-primary/20 to-border/10" />
                    {enrichmentStatus === 'collecting' && (
                      <motion.div
                        className="absolute top-0 w-1 h-8 bg-accent-primary rounded-full"
                        animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                  </div>

                  {/* Enriched Findings Core */}
                  <div className={`relative z-20 w-full glass-panel p-6 rounded-2xl border transition-all duration-500 bg-background-secondary/80 backdrop-blur-xl ${
                    enrichmentStatus === 'completed' ? 'border-status-critical ' : 'border-accent-primary/40'
                  }`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-[40px] rounded-full pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div>
                        <h3 className="text-xl font-bold text-text-primary mb-1">
                          {enrichmentStatus === 'completed' ? 'Enriched Threat Findings' : 'Master Case context'}
                        </h3>
                        <span className="text-[11px] font-mono font-bold text-accent-primary bg-accent-primary/10 border border-accent-primary/20 px-2 py-0.5 rounded ">{phase3.incidentId}</span>
                      </div>
                      
                      <div className={`text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border transition-colors ${
                        enrichmentStatus === 'completed' ? 'bg-status-critical/10 text-status-critical border-status-critical/30 ' : 'bg-status-warning/10 text-status-warning border-status-warning/30'
                      }`}>
                        {enrichmentStatus === 'completed' ? 'Enriched' : 'Awaiting Enrichment'}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-4 border-b border-border/20 pb-4 relative z-10">
                      <div>
                        <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Source / Indicator</span>
                        <span className="text-[12px] font-mono text-text-primary truncate block w-full">{phase2.ipAddress}</span>
                      </div>
                      <div>
                        <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Final Confidence</span>
                        <div className="flex items-center gap-2">
                          {enrichmentStatus === 'completed' && <span className="text-[11px] text-text-secondary line-through">97%</span>}
                          {enrichmentStatus === 'completed' && <span className="text-text-secondary/50">→</span>}
                          <motion.span 
                            key={confidence}
                            initial={enrichmentStatus === 'completed' ? { scale: 1.5, color: '#39C6E0' } : false}
                            animate={{ scale: 1, color: enrichmentStatus === 'completed' ? '#22c55e' : '#A6E6F2' }}
                            className="text-sm font-bold inline-block"
                          >
                            {confidence}%
                          </motion.span>
                        </div>
                      </div>
                    </div>

                    {/* Enriched Findings Dropdown Data */}
                    <AnimatePresence>
                      {enrichmentStatus === 'completed' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="pt-2 grid grid-cols-2 gap-y-4 gap-x-2 relative z-10"
                        >
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Reputation</span>
                            <span className="text-[12px] font-bold text-status-critical">Suspicious</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Abuse Score</span>
                            <span className="text-[12px] font-bold text-status-critical">87/100</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Malware Family</span>
                            <span className="text-[12px] font-semibold text-text-primary">{phase4.malwareFamily}</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Associated C2</span>
                            <span className="text-[12px] font-semibold text-text-primary truncate block w-full">{phase4.c2Domain}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Asset Context</span>
                            <span className="text-[12px] font-semibold text-text-primary">{phase1.asset} ({phase1.complianceContext})</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Risk</span>
                            <span className="text-[12px] font-bold text-status-critical">{phase1.risk}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* MITRE ATT&CK Analysis Panel */}
                  <AnimatePresence>
                    {enrichmentStatus === 'completed' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                        className="glass-panel p-5 rounded-xl border border-accent-primary/40 bg-accent-primary/5 overflow-hidden w-full"
                      >
                        <h4 className="text-[11px] font-bold text-accent-primary uppercase tracking-[0.2em] mb-4 flex items-center">
                          <Shield className="w-3.5 h-3.5 mr-2" />
                          MITRE ATT&CK Analysis
                        </h4>
                        <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-3">
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Detected Technique</span>
                            <span className="text-[12px] font-bold text-text-primary">{phase3.mitreTactics[0].split(' - ')[0]}</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Detected Tactic</span>
                            <span className="text-[12px] font-bold text-text-primary truncate block w-full">{phase3.mitreTactics[0].split(' - ')[1]}</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Confidence</span>
                            <span className="text-[12px] font-bold text-status-success">99%</span>
                          </div>
                          <div>
                            <span className="text-[11px] uppercase tracking-widest text-text-secondary block mb-1">Risk</span>
                            <span className="text-[12px] font-bold text-status-critical">{phase1.risk}</span>
                          </div>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed pt-3 border-t border-border/10">
                          InSoctor AI mapped the detected behavior to the MITRE ATT&CK framework before selecting a response strategy.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Why This Threat Is High Risk Panel (Appears after completion) */}
                  <AnimatePresence>
                    {enrichmentStatus === 'completed' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="glass-panel p-5 rounded-xl border border-status-critical/30 bg-status-critical/5 overflow-hidden w-full"
                      >
                        <h4 className="text-[11px] font-bold text-status-critical uppercase tracking-[0.2em] mb-4 flex items-center">
                          <ShieldAlert className="w-3.5 h-3.5 mr-2" />
                          Why This Threat Is High Risk
                        </h4>
                        <ul className="space-y-3">
                          <li className="flex items-start">
                            <span className="text-status-critical mr-2 text-xs mt-0.5">•</span>
                            <span className="text-[11px] text-text-primary/90 leading-tight">{phase4.intelSummary}</span>
                          </li>
                          {phase2.signals.map((signal, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-status-critical mr-2 text-xs mt-0.5">•</span>
                              <span className="text-[11px] text-text-primary/90 leading-tight">{signal}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ThreatIntelligence;
