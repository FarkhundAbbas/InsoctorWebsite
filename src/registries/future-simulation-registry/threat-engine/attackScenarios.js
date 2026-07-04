import { KeyRound, FileWarning, MailWarning, Share2, Terminal } from 'lucide-react';

export const attackScenarios = [
  {
    id: 'brute-force',
    title: 'RDP Brute Force',
    icon: KeyRound,
    description: 'Credential access attempts against external-facing assets using automated password guessing.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Core Database Server',
        threat: 'RDP Brute Force',
        threatActor: 'External Botnet',
        alertVolume: '50 Authentication Failures',
        complianceContext: 'PCI-DSS Sensitive Asset',
        risk: 'High',
        description: 'Impossible-travel logins against a critical database server. Watch InSoctor AI triage, correlate, and contain the account takeover — end to end.'
      },
      phase2: {
        primaryAlert: 'Auth Alert',
        ipAddress: '185.12.44.21',
        location: 'Russian Federation',
        signals: [
          'Multiple failed RDP attempts (Event ID 4625)',
          'Successful login from unusual location',
          'Process hollowing detected (svchost.exe)'
        ],
        failedAttempts: 50,
        detectionType: "Brute Force",
        target: "Core Database Server",
        environment: "Production Environment",
        businessRisk: "Credential compromise could expose financial records."
      },
      phase3: {
        incidentId: 'INC-2026-0001',
        problem: 'Duplicate alerts cause extreme analyst fatigue and wasted effort.',
        aiAction: 'InSoctor AI autonomously correlates 50 raw events into 1 investigation.',
        outcome: '98% reduction in L1 manual review time.',
        mergeReason: 'Temporal proximity and shared target IP (185.12.44.21) across 50 authentication failures.',
        mitreTactics: ['T1110.001 - Password Guessing', 'T1078 - Valid Accounts', 'T1021.001 - Remote Desktop Protocol']
      },
      phase4: {
        enrichmentSource: 'CrowdStrike Threat Graph',
        c2Domain: 'malicious-auth-proxy.ru',
        malwareFamily: 'TrickBot Loader',
        intelSummary: 'IP 185.12.44.21 is a known initial access broker node actively targeting financial institutions.'
      },
      phase5: {
        title: 'Database Compromise via RDP',
        summary: 'An external threat actor utilized brute-force techniques to compromise a valid account on a sensitive database server. After gaining access via RDP, the actor attempted to execute a known malware loader.',
        stages: [
          { time: 'T-00:45', action: 'Initial Access', detail: '50 failed RDP attempts originating from 185.12.44.21.' },
          { time: 'T-00:05', action: 'Compromise', detail: 'Successful login achieved for user admin_svc.' },
          { time: 'T+00:02', action: 'Execution', detail: 'Suspicious PowerShell payload executed in memory.' }
        ]
      },
      phase6: {
        playbookName: 'Account Takeover Response',
        steps: [
          { title: 'Isolate Asset', description: 'Isolate the database server from the network.', actionType: 'containment' },
          { title: 'Block IP', description: 'Block 185.12.44.21 at the perimeter firewall.', actionType: 'containment' },
          { title: 'Reset Credentials', description: 'Force password reset for admin_svc.', actionType: 'remediation' }
        ]
      },
      phase7: {
        approverRole: 'CISO / Head of Security',
        approvalPolicy: 'Tier 1 Asset Containment Policy'
      },
      phase8: {
        containmentAction: 'Asset isolated via EDR. Perimeter block rule active.',
        recoveryAction: 'Initiating forensic image capture and credential rotation workflow.'
      }
    }
  },
  {
    id: 'ransomware',
    title: 'Ransomware',
    icon: FileWarning,
    description: 'Rapid file encryption, volume shadow copy deletion, and lateral movement precursors.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'EHR File Share',
        threat: 'Ransomware Precursor',
        threatActor: 'FIN12 Affiliate',
        alertVolume: '200 File Activity Anomalies',
        complianceContext: 'HIPAA Regulated Data',
        risk: 'Critical',
        description: 'Rapid file encryption signals detected on a central records database. Watch InSoctor AI contain the threat before data exfiltration.'
      },
      phase2: {
        primaryAlert: 'Mass File Modification',
        ipAddress: '10.5.22.14 (Internal)',
        location: 'On-Premises Datacenter',
        signals: [
          'Abnormal volume of file renames (.enc extension)',
          'Volume Shadow Copy deletion via vssadmin',
          'High CPU utilization by unknown binary'
        ],
        failedAttempts: 200,
        detectionType: "File Encryption Activity",
        target: "EHR File Share",
        environment: "Internal Network",
        businessRisk: "Data unavailability and potential extortion."
      },
      phase3: {
        incidentId: 'INC-2026-0084',
        problem: 'Siloed EDR and File Integrity alerts overwhelm analysts during critical ransomware windows.',
        aiAction: 'InSoctor AI correlates host telemetry with file share logs into a single high-severity ransomware case.',
        outcome: 'Response time reduced from 45 mins to 2 mins.',
        mergeReason: 'Concurrent VSS deletion and mass file modification on EHR-DB-01 triggered by the same parent process.',
        mitreTactics: ['T1486 - Data Encrypted for Impact', 'T1490 - Inhibit System Recovery', 'T1048 - Exfiltration Over Alternative Protocol']
      },
      phase4: {
        enrichmentSource: 'Mandiant Advantage',
        c2Domain: 'health-backup-sync.xyz',
        malwareFamily: 'Ryuk / Conti Variant',
        intelSummary: 'Process behavior matches known ransomware deployment patterns associated with FIN12.'
      },
      phase5: {
        title: 'EHR Ransomware Deployment',
        summary: 'A compromised internal endpoint attempted to deploy ransomware across the Electronic Health Records database. The threat actor disabled local recovery options before initiating mass encryption.',
        stages: [
          { time: 'T-00:10', action: 'Defense Evasion', detail: 'vssadmin.exe used to delete Volume Shadow Copies.' },
          { time: 'T-00:02', action: 'Impact', detail: 'Rapid file modification detected on EHR shared drives.' },
          { time: 'T+00:00', action: 'C2 Beacon', detail: 'Outbound connection to health-backup-sync.xyz detected.' }
        ]
      },
      phase6: {
        playbookName: 'Ransomware Containment',
        steps: [
          { title: 'Quarantine Host', description: 'Immediately quarantine EHR-DB-01 to prevent lateral spread.', actionType: 'containment' },
          { title: 'Terminate Process', description: 'Kill the encrypting binary and its parent processes.', actionType: 'containment' },
          { title: 'Invoke IR Team', description: 'Page the on-call Incident Response team for breach assessment.', actionType: 'escalation' }
        ]
      },
      phase7: {
        approverRole: 'Medical Director / Privacy Officer',
        approvalPolicy: 'Critical Systems Containment'
      },
      phase8: {
        containmentAction: 'Host quarantined. Malicious processes terminated.',
        recoveryAction: 'Initiating automated restore from immutable backups.'
      }
    }
  },
  {
    id: 'phishing',
    title: 'Spear Phishing',
    icon: MailWarning,
    description: 'Targeted email campaigns aimed at credential harvesting and Business Email Compromise (BEC).',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Executive Email Inbox',
        threat: 'Spear Phishing / BEC',
        threatActor: 'Financial Motivated Group',
        alertVolume: '15 Inbox Rules Created',
        complianceContext: 'Executive PII / Financial Data',
        risk: 'Medium',
        description: 'A targeted Business Email Compromise (BEC) attack against company executives. Watch InSoctor AI trace the phishing campaign and secure the accounts.'
      },
      phase2: {
        primaryAlert: 'Suspicious Inbox Rule',
        ipAddress: '45.33.22.11',
        location: 'Nigeria',
        signals: [
          'Login from unusual location (Nigeria)',
          'Creation of inbox rule forwarding emails to external address',
          'Access to sensitive financial records in SharePoint'
        ],
        failedAttempts: 15,
        detectionType: "Inbox Manipulation",
        target: "Executive Email Inbox",
        environment: "Cloud Workspaces (O365)",
        businessRisk: "Financial fraud and sensitive data exfiltration."
      },
      phase3: {
        incidentId: 'INC-2026-0305',
        problem: 'Email alerts and SharePoint access logs are often reviewed by different teams.',
        aiAction: 'InSoctor AI links the compromised email login to subsequent data access.',
        outcome: 'Unified visibility into the full BEC kill chain.',
        mergeReason: 'Same session ID and IP address observed performing suspicious email rule creation and SharePoint access.',
        mitreTactics: ['T1566 - Phishing', 'T1114 - Email Collection', 'T1098 - Account Manipulation']
      },
      phase4: {
        enrichmentSource: 'Microsoft Defender Threat Intel',
        c2Domain: 'billing-update-portal.com',
        malwareFamily: 'BEC Toolkit',
        intelSummary: 'The forwarding address and login IP are associated with a known BEC campaign targeting enterprise financial teams.'
      },
      phase5: {
        title: 'Executive BEC and Data Access',
        summary: 'An executive account was compromised via spear-phishing. The attacker set up forwarding rules to intercept financial communications and accessed SharePoint directories containing sensitive data.',
        stages: [
          { time: 'T-24:00', action: 'Initial Access', detail: 'Executive clicked malicious link in "Urgent Invoice" email.' },
          { time: 'T-00:30', action: 'Persistence', detail: 'Inbox rule created to forward emails containing "invoice" or "payment".' },
          { time: 'T-00:05', action: 'Collection', detail: 'Attacker accessed restricted financial records.' }
        ]
      },
      phase6: {
        playbookName: 'BEC Containment & Audit',
        steps: [
          { title: 'Disable Account', description: 'Instantly disable the compromised Azure AD account.', actionType: 'containment' },
          { title: 'Remove Inbox Rules', description: 'Delete the malicious forwarding rules via Graph API.', actionType: 'remediation' },
          { title: 'Initiate Search & Destroy', description: 'Find and delete the original phishing email from all inboxes.', actionType: 'remediation' }
        ]
      },
      phase7: {
        approverRole: 'IT Security Lead',
        approvalPolicy: 'Executive Account Suspension'
      },
      phase8: {
        containmentAction: 'Account disabled. Active sessions revoked.',
        recoveryAction: 'Generating impact report based on accessed SharePoint documents.'
      }
    }
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain',
    icon: Share2,
    description: 'Compromise of trusted third-party software updates leading to widespread backdoor access.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'IT Management Agent',
        threat: 'Software Supply Chain Compromise',
        threatActor: 'APT29 / Cozy Bear',
        alertVolume: 'Alerts across 5 distinct regions',
        complianceContext: 'Global Enterprise Network',
        risk: 'Critical',
        description: 'A sophisticated supply chain attack affecting multiple regional offices simultaneously. Watch InSoctor AI correlate the campaign globally.'
      },
      phase2: {
        primaryAlert: 'Suspicious DLL Load',
        ipAddress: '192.168.x.x (Multiple Nodes)',
        location: 'Global',
        signals: [
          'Unsigned DLL loaded by a trusted IT management agent',
          'Unexpected outbound connections to newly registered domains',
          'Service creation with SYSTEM privileges'
        ],
        failedAttempts: 5,
        detectionType: "DLL Hijacking / Backdoor",
        target: "Multiple IT Endpoints",
        environment: "Global Enterprise WAN",
        businessRisk: "Complete loss of network control to APT."
      },
      phase3: {
        incidentId: 'INC-2026-0999',
        problem: 'Analysts struggle to see the big picture when identical alerts fire across isolated network segments.',
        aiAction: 'InSoctor AI performs cross-segment correlation, identifying a systemic supply chain campaign.',
        outcome: '1 global case created instead of 50 isolated endpoint alerts.',
        mergeReason: 'Identical file hashes, process command lines, and network IOCs observed across 5 independent regions within a 10-minute window.',
        mitreTactics: ['T1195 - Supply Chain Compromise', 'T1543 - Create or Modify System Process', 'T1071 - Application Layer Protocol']
      },
      phase4: {
        enrichmentSource: 'Global Threat Intelligence',
        c2Domain: 'update.it-management-vendor.com',
        malwareFamily: 'Sunburst Variant',
        intelSummary: 'The compromised IT agent is downloading a known APT backdoor. This is a global supply chain incident.'
      },
      phase5: {
        title: 'Global Supply Chain Attack',
        summary: 'A trusted IT management software used by the enterprise was compromised at the vendor level. The malicious update was pushed to multiple offices, leading to widespread backdoor installation.',
        stages: [
          { time: 'T-48:00', action: 'Initial Access', detail: 'Malicious update downloaded by the IT management agent.' },
          { time: 'T-02:00', action: 'Execution', detail: 'Backdoor DLL loaded into memory across multiple endpoints.' },
          { time: 'T-00:15', action: 'C2 Beacon', detail: 'Simultaneous beacons to attacker infrastructure detected globally.' }
        ]
      },
      phase6: {
        playbookName: 'Global Supply Chain Response',
        steps: [
          { title: 'Global IOC Block', description: 'Push C2 domain blocks to all regional firewalls.', actionType: 'containment' },
          { title: 'Isolate Agent', description: 'Use EDR to isolate the compromised IT management service globally.', actionType: 'containment' },
          { title: 'Vendor Notification', description: 'Auto-generate and distribute executive summaries to the software vendor.', actionType: 'escalation' }
        ]
      },
      phase7: {
        approverRole: 'Global SOC Director',
        approvalPolicy: 'Enterprise-Wide Emergency Actions'
      },
      phase8: {
        containmentAction: 'Global IOC blocks applied. Service isolated on 500+ endpoints.',
        recoveryAction: 'Coordinating with the software vendor for clean updates and patches.'
      }
    }
  },
  {
    id: 'powershell',
    title: 'Fileless / PowerShell',
    icon: Terminal,
    description: 'Execution of malicious commands entirely in memory, evading traditional file-based antivirus.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Web Application Server',
        threat: 'Fileless Malware Execution',
        threatActor: 'Initial Access Broker',
        alertVolume: '8 Encoded Commands',
        complianceContext: 'Production Web Tier',
        risk: 'High',
        description: 'A fileless malware attack utilizing heavily obfuscated PowerShell commands. Watch InSoctor AI decode and halt the attack in real-time.'
      },
      phase2: {
        primaryAlert: 'Encoded PowerShell Execution',
        ipAddress: '10.0.4.55 (DMZ)',
        location: 'Production Web DMZ',
        signals: [
          'powershell.exe -nop -w hidden -enc [Base64]',
          'Network connection from powershell.exe to unknown external IP',
          'LSASS memory access attempt blocked'
        ],
        failedAttempts: 8,
        detectionType: "Obfuscated Command Execution",
        target: "Web Application Server",
        environment: "DMZ Network",
        businessRisk: "Potential pivot to internal network and credential theft."
      },
      phase3: {
        incidentId: 'INC-2026-0442',
        problem: 'Obfuscated commands bypass static signatures and make manual analysis extremely slow.',
        aiAction: 'InSoctor AI dynamically decodes the Base64 payload and identifies the underlying malicious intent.',
        outcome: 'Instant extraction of C2 indicators and injection techniques.',
        mergeReason: 'Sequential execution of suspicious PowerShell commands spawned from w3wp.exe (IIS worker process).',
        mitreTactics: ['T1059.001 - PowerShell', 'T1027 - Obfuscated Files or Information', 'T1003.001 - LSASS Memory']
      },
      phase4: {
        enrichmentSource: 'AMSI / InSoctor AI Decoder',
        c2Domain: 'raw.githubusercontent.com/malicious-repo',
        malwareFamily: 'Cobalt Strike / Invoke-Mimikatz',
        intelSummary: 'The decoded payload attempts to download and reflectively load a known credential dumping tool into memory.'
      },
      phase5: {
        title: 'Fileless Credential Dumping Attempt',
        summary: 'An attacker exploited a vulnerability in the web application (w3wp.exe) to spawn a PowerShell process. They executed an obfuscated, fileless payload attempting to download and run Mimikatz to dump credentials.',
        stages: [
          { time: 'T-00:15', action: 'Initial Access', detail: 'Web shell dropped via vulnerable upload endpoint.' },
          { time: 'T-00:03', action: 'Execution', detail: 'Obfuscated PowerShell command executed by w3wp.exe.' },
          { time: 'T-00:01', action: 'Credential Access', detail: 'Attempted LSASS memory read blocked by EDR.' }
        ]
      },
      phase6: {
        playbookName: 'Fileless Execution Response',
        steps: [
          { title: 'Kill Process Tree', description: 'Terminate the malicious w3wp.exe and child powershell.exe processes.', actionType: 'containment' },
          { title: 'Block External IP', description: 'Block the remote IP hosting the PowerShell script.', actionType: 'containment' },
          { title: 'Patch Vulnerability', description: 'Route a high-priority ticket to DevSecOps to patch the upload endpoint.', actionType: 'remediation' }
        ]
      },
      phase7: {
        approverRole: 'SecOps Lead',
        approvalPolicy: 'DMZ Server Process Termination'
      },
      phase8: {
        containmentAction: 'Malicious process tree terminated successfully.',
        recoveryAction: 'Web server isolated pending forensic review and patching.'
      }
    }
  }
];
