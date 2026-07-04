import React, { useState } from 'react';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import SimulationStatusBar from './components/layout/SimulationStatusBar';
import Hero from './components/sections/Hero';
import CapabilityStrip from './components/sections/CapabilityStrip';
import AIGovernanceConfiguration from './components/sections/AIGovernanceConfiguration';
import ExperiencePlaceholder from './components/sections/ExperiencePlaceholder';
import CTA from './components/sections/CTA';
import ThreatScenarioSelection from './components/sections/ThreatScenarioSelection';
import ThreatDetectionPreview from './components/sections/ThreatDetectionPreview';
import AITriage from './components/sections/AITriage';
import ThreatIntelligence from './components/sections/ThreatIntelligence';
import AttackStoryGeneration from './components/sections/AttackStoryGeneration';
import PlaybookBuilder from './components/sections/PlaybookBuilder';
import AIGovernance from './components/sections/AIGovernance';
import AutonomousResponse from './components/sections/AutonomousResponse';
import JourneySummaryStrip from './components/sections/JourneySummaryStrip';
import JourneyConnector from './components/common/JourneyConnector';
import { useScrollEngine } from './hooks/useScrollEngine';

function App() {
  const { activeSection } = useScrollEngine();
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [investigationStarted, setInvestigationStarted] = useState(false);
  const [triageStatus, setTriageStatus] = useState('waiting'); // waiting | started | correlating | case_created
  const [enrichmentStatus, setEnrichmentStatus] = useState('waiting'); // waiting | started | collecting | completed
  const [asgStatus, setAsgStatus] = useState('waiting'); // waiting | started | generating | completed
  const [playbookStatus, setPlaybookStatus] = useState('waiting'); // waiting | started | generating | completed
  const [governanceStatus, setGovernanceStatus] = useState('waiting'); // waiting | started | reviewing | pending_approval | approved | rejected
  const [responseStatus, setResponseStatus] = useState('waiting'); // waiting | started | executing | completed
  const [selectedAIMode, setSelectedAIMode] = useState('autonomous'); // enrich_only | ai_triage | autonomous

  // Map the activeSection to the SimulationStatusBar stages
  const getActiveStage = () => {
    if (activeSection === 'hero') return null;
    if (activeSection === 'threat-scenario-selection') return 'industry';
    if (activeSection === 'threat-detection') return 'threat';
    return activeSection;
  };

  return (
    <div className="bg-background-primary min-h-screen text-text-primary selection:bg-accent-primary selection:text-background-primary">
      <Navigation />
      
      <main>
        <Hero />
        <JourneyConnector isActive={true} />
        <CapabilityStrip />
        <JourneyConnector isActive={true} />

        <AIGovernanceConfiguration
          selectedAIMode={selectedAIMode}
          setSelectedAIMode={setSelectedAIMode}
        />
        <JourneyConnector isActive={true} />
        
        <ThreatScenarioSelection 
          selectedScenario={selectedScenario}
          setSelectedScenario={setSelectedScenario}
          investigationStarted={investigationStarted}
          setInvestigationStarted={setInvestigationStarted}
        />
        <JourneyConnector isActive={investigationStarted} />
        
        <ThreatDetectionPreview 
          selectedScenario={selectedScenario}
          investigationStarted={investigationStarted}
          triageStatus={triageStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={investigationStarted} />
        
        <AITriage 
          selectedScenario={selectedScenario}
          investigationStarted={investigationStarted}
          triageStatus={triageStatus}
          setTriageStatus={setTriageStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={triageStatus === 'case_created'} />
        
        <ThreatIntelligence
          selectedScenario={selectedScenario}
          triageStatus={triageStatus}
          enrichmentStatus={enrichmentStatus}
          setEnrichmentStatus={setEnrichmentStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={enrichmentStatus === 'completed'} />
        
        <AttackStoryGeneration
          selectedScenario={selectedScenario}
          enrichmentStatus={enrichmentStatus}
          asgStatus={asgStatus}
          setAsgStatus={setAsgStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={asgStatus === 'completed'} />
        
        <PlaybookBuilder
          selectedScenario={selectedScenario}
          asgStatus={asgStatus}
          playbookStatus={playbookStatus}
          setPlaybookStatus={setPlaybookStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={playbookStatus === 'completed'} />
        
        <AIGovernance
          selectedScenario={selectedScenario}
          playbookStatus={playbookStatus}
          governanceStatus={governanceStatus}
          setGovernanceStatus={setGovernanceStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={responseStatus !== 'waiting'} />
        
        <AutonomousResponse
          selectedScenario={selectedScenario}
          governanceStatus={governanceStatus}
          responseStatus={responseStatus}
          setResponseStatus={setResponseStatus}
          selectedAIMode={selectedAIMode}
        />
        <JourneyConnector isActive={responseStatus === 'completed'} />
        <JourneySummaryStrip responseStatus={responseStatus} selectedAIMode={selectedAIMode} selectedScenario={selectedScenario} />
        <CTA />
      </main>

      <Footer />
      <SimulationStatusBar 
        activeStage={getActiveStage()} 
        selectedScenario={selectedScenario}
        investigationStarted={investigationStarted}
        triageStatus={triageStatus}
        enrichmentStatus={enrichmentStatus}
        asgStatus={asgStatus}
        playbookStatus={playbookStatus}
        governanceStatus={governanceStatus}
        responseStatus={responseStatus}
        selectedAIMode={selectedAIMode}
      />
    </div>
  );
}

export default App;
