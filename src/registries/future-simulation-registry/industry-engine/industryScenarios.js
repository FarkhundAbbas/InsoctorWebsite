import { Landmark, Activity, ShoppingBag, GraduationCap, ShieldCheck } from 'lucide-react';

export const industryScenarios = [
  {
    id: 'banking',
    title: 'Banking',
    icon: Landmark,
    description: 'Financial identity attacks, brute-force attempts, fraud signals, and PCI-aligned security operations.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Core Banking Server',
        threat: 'RDP Brute Force',
        threatActor: 'External Source',
        alertVolume: '50 Authentication Failures',
        complianceContext: 'PCI-DSS Sensitive Asset',
        risk: 'High',
        description: 'Impossible-travel logins against a core banking platform. Watch InSoctor AI triage, correlate, and contain the account takeover — end to end.'
      },
      phase2: {
        primaryAlert: 'Auth Alert',
        ipAddress: '185.12.44.21',
        location: 'Russian Federation',
        signals: [
          'Multiple failed RDP attempts (Event ID 4625)',
          'Successful login from unusual location',
          'Process hollowing detected (svchost.exe)'
        ]
      },
      phase3: {
        incidentId: 'INC-2026-0001',
        problem: 'Duplicate alerts cause extreme analyst fatigue and wasted effort.',
        aiAction: 'InSoctor AI autonomously correlates 50 raw events into 1 investigation.',
        outcome: '98% reduction in L1 manual review time.',
        mergeReason: 'Temporal proximity and shared target IP (185.12.44.21) across 50 authentication failures on PCI-DSS asset.',
        mitreTactics: ['T1110.001 - Password Guessing', 'T1078 - Valid Accounts', 'T1021.001 - Remote Desktop Protocol']
      },
      phase4: {
        enrichmentSource: 'CrowdStrike Threat Graph',
        c2Domain: 'malicious-auth-proxy.ru',
        malwareFamily: 'TrickBot / Emotet Loader',
        intelSummary: 'IP 185.12.44.21 is a known initial access broker node actively targeting financial institutions.'
      },
      phase5: {
        title: 'Core Banking Compromise via RDP',
        summary: 'An external threat actor utilized brute-force techniques to compromise a valid account on a PCI-DSS sensitive core banking server. After gaining access via RDP, the actor attempted to execute a known malware loader.',
        stages: [
          { time: 'T-00:45', action: 'Initial Access', detail: '50 failed RDP attempts originating from 185.12.44.21.' },
          { time: 'T-00:05', action: 'Compromise', detail: 'Successful login achieved for user admin_svc.' },
          { time: 'T+00:02', action: 'Execution', detail: 'Suspicious PowerShell payload executed in memory.' }
        ]
      },
      phase6: {
        playbookName: 'Account Takeover Response (PCI-DSS)',
        steps: [
          { title: 'Isolate Asset', description: 'Isolate the core banking server from the network.', actionType: 'containment' },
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
    id: 'healthcare',
    title: 'Healthcare',
    icon: Activity,
    description: 'Patient data protection, suspicious access, ransomware signals, and HIPAA-aligned workflows.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'EHR Database Server',
        threat: 'Ransomware Precursor',
        threatActor: 'FIN12 Affiliate',
        alertVolume: '200 File Activity Anomalies',
        complianceContext: 'HIPAA Regulated Data',
        risk: 'Critical',
        description: 'Rapid file encryption signals detected on a central Electronic Health Records database. Watch InSoctor AI contain the threat before data exfiltration.'
      },
      phase2: {
        primaryAlert: 'Mass File Modification',
        ipAddress: '10.5.22.14 (Internal)',
        location: 'On-Premises Datacenter',
        signals: [
          'Abnormal volume of file renames (.enc extension)',
          'Volume Shadow Copy deletion via vssadmin',
          'High CPU utilization by unknown binary'
        ]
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
        playbookName: 'Ransomware Containment (HIPAA)',
        steps: [
          { title: 'Quarantine Host', description: 'Immediately quarantine EHR-DB-01 to prevent lateral spread.', actionType: 'containment' },
          { title: 'Terminate Process', description: 'Kill the encrypting binary and its parent processes.', actionType: 'containment' },
          { title: 'Invoke IR Team', description: 'Page the on-call Incident Response team for HIPAA breach assessment.', actionType: 'escalation' }
        ]
      },
      phase7: {
        approverRole: 'Medical Director / Privacy Officer',
        approvalPolicy: 'HIPAA Critical Systems Containment'
      },
      phase8: {
        containmentAction: 'Host quarantined. Malicious processes terminated.',
        recoveryAction: 'Initiating automated restore from immutable backups.'
      }
    }
  },
  {
    id: 'retail',
    title: 'Retail',
    icon: ShoppingBag,
    description: 'Payment fraud, account abuse, POS threats, and transaction risk monitoring.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Payment Gateway API',
        threat: 'Carding / Bot Attack',
        threatActor: 'Automated Botnet',
        alertVolume: '15,000 Auth Requests/min',
        complianceContext: 'PCI-DSS Tier 1',
        risk: 'High',
        description: 'A massive distributed credential stuffing attack against the e-commerce payment gateway. Watch InSoctor AI dynamically block the botnet.'
      },
      phase2: {
        primaryAlert: 'WAF Rate Limit Exceeded',
        ipAddress: 'Multiple (Distributed)',
        location: 'Global Botnet',
        signals: [
          'Unprecedented spike in /api/checkout/auth',
          'High rate of declined transactions',
          'User-Agent anomalies matching known bot tools'
        ]
      },
      phase3: {
        incidentId: 'INC-2026-0122',
        problem: 'Volumetric WAF alerts mask the true nature of distributed carding attacks.',
        aiAction: 'InSoctor AI identifies the distributed IPs as a coordinated botnet campaign.',
        outcome: 'Automated extraction of 400+ malicious IPs for blocking.',
        mergeReason: 'Identical payload structures and timing patterns across 15,000 requests from diverse IPs.',
        mitreTactics: ['T1111 - Two-Factor Authentication Interception', 'T1078 - Valid Accounts', 'T1498 - Network Denial of Service']
      },
      phase4: {
        enrichmentSource: 'Akamai / Cloudflare Intel',
        c2Domain: 'N/A (Botnet C2)',
        malwareFamily: 'SneakerBot / Carding Tool',
        intelSummary: 'Request patterns match a known credential stuffing tool recently updated on underground forums.'
      },
      phase5: {
        title: 'Distributed Carding Attack',
        summary: 'A coordinated botnet launched a credential stuffing and carding attack against the main checkout API, attempting to validate stolen credit card numbers using customer accounts.',
        stages: [
          { time: 'T-00:05', action: 'Reconnaissance', detail: 'Low-volume probing of the checkout API endpoint.' },
          { time: 'T-00:01', action: 'Attack', detail: 'Volume spiked to 15,000 requests per minute.' },
          { time: 'T+00:00', action: 'Impact', detail: 'Significant increase in payment processor decline rates.' }
        ]
      },
      phase6: {
        playbookName: 'Anti-Bot & Fraud Response',
        steps: [
          { title: 'Enable WAF Under Attack Mode', description: 'Deploy strict JS challenges for all checkout requests.', actionType: 'containment' },
          { title: 'Update IP Blocklist', description: 'Push identified botnet IPs to the perimeter firewall.', actionType: 'containment' },
          { title: 'Notify Fraud Team', description: 'Alert the internal fraud team of potential account compromises.', actionType: 'escalation' }
        ]
      },
      phase7: {
        approverRole: 'VP of E-Commerce / Fraud',
        approvalPolicy: 'Revenue-Impacting WAF Rules'
      },
      phase8: {
        containmentAction: 'WAF rules updated. Dynamic JS challenge enabled.',
        recoveryAction: 'Monitoring transaction success rates to ensure zero false positives.'
      }
    }
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    description: 'Student account misuse, phishing, endpoint compromise, and campus network threats.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Faculty Email System',
        threat: 'Spear Phishing / BEC',
        threatActor: 'Financial Motivated Group',
        alertVolume: '15 Inbox Rules Created',
        complianceContext: 'FERPA / PII',
        risk: 'Medium',
        description: 'A targeted Business Email Compromise (BEC) attack against university faculty. Watch InSoctor AI trace the phishing campaign and secure the accounts.'
      },
      phase2: {
        primaryAlert: 'Suspicious Inbox Rule',
        ipAddress: '45.33.22.11',
        location: 'Nigeria',
        signals: [
          'Login from unusual location (Nigeria)',
          'Creation of inbox rule forwarding emails to external address',
          'Access to sensitive student records in SharePoint'
        ]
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
        c2Domain: 'university-billing-update.com',
        malwareFamily: 'BEC Toolkit',
        intelSummary: 'The forwarding address and login IP are associated with a known BEC campaign targeting higher education.'
      },
      phase5: {
        title: 'Faculty BEC and Data Access',
        summary: 'A faculty members account was compromised via spear-phishing. The attacker set up forwarding rules to intercept financial communications and accessed SharePoint directories containing student PII.',
        stages: [
          { time: 'T-24:00', action: 'Initial Access', detail: 'Faculty clicked malicious link in "Urgent Invoice" email.' },
          { time: 'T-00:30', action: 'Persistence', detail: 'Inbox rule created to forward emails containing "invoice" or "payment".' },
          { time: 'T-00:05', action: 'Collection', detail: 'Attacker accessed FERPA-regulated student records.' }
        ]
      },
      phase6: {
        playbookName: 'BEC Containment & Audit',
        steps: [
          { title: 'Disable Account', description: 'Instantly disable the compromised faculty Azure AD account.', actionType: 'containment' },
          { title: 'Remove Inbox Rules', description: 'Delete the malicious forwarding rules via Graph API.', actionType: 'remediation' },
          { title: 'Initiate Search & Destroy', description: 'Find and delete the original phishing email from all campus inboxes.', actionType: 'remediation' }
        ]
      },
      phase7: {
        approverRole: 'University IT Security Lead',
        approvalPolicy: 'Faculty Account Suspension'
      },
      phase8: {
        containmentAction: 'Account disabled. Active sessions revoked.',
        recoveryAction: 'Generating FERPA impact report based on accessed SharePoint documents.'
      }
    }
  },
  {
    id: 'mssp',
    title: 'MSSP',
    icon: ShieldCheck,
    description: 'Multi-tenant alert correlation, client-specific investigations, and shared SOC workflows.',
    status: 'active',
    scenarioData: {
      phase1: {
        asset: 'Cross-Tenant Supply Chain',
        threat: 'Software Supply Chain Compromise',
        threatActor: 'APT29 / Cozy Bear',
        alertVolume: 'Alerts across 5 distinct clients',
        complianceContext: 'Multi-Tenant Confidentiality',
        risk: 'Critical',
        description: 'A sophisticated supply chain attack affecting multiple managed clients simultaneously. Watch InSoctor AI correlate the campaign across tenant boundaries.'
      },
      phase2: {
        primaryAlert: 'Suspicious DLL Load',
        ipAddress: '192.168.x.x (Multiple Tenants)',
        location: 'Global',
        signals: [
          'Unsigned DLL loaded by a trusted IT management agent',
          'Unexpected outbound connections to newly registered domains',
          'Service creation with SYSTEM privileges'
        ]
      },
      phase3: {
        incidentId: 'INC-2026-0999',
        problem: 'MSSP analysts struggle to see the big picture when identical alerts fire across isolated client tenants.',
        aiAction: 'InSoctor AI performs cross-tenant correlation, identifying a systemic supply chain campaign.',
        outcome: '1 global case created instead of 50 isolated client alerts.',
        mergeReason: 'Identical file hashes, process command lines, and network IOCs observed across 5 independent client environments within a 10-minute window.',
        mitreTactics: ['T1195 - Supply Chain Compromise', 'T1543 - Create or Modify System Process', 'T1071 - Application Layer Protocol']
      },
      phase4: {
        enrichmentSource: 'Global Threat Intelligence',
        c2Domain: 'update.it-management-vendor.com',
        malwareFamily: 'Sunburst Variant',
        intelSummary: 'The compromised IT agent is downloading a known APT backdoor. This is a global supply chain incident.'
      },
      phase5: {
        title: 'Multi-Tenant Supply Chain Attack',
        summary: 'A trusted IT management software used by the MSSP was compromised at the vendor level. The malicious update was pushed to multiple clients, leading to widespread backdoor installation.',
        stages: [
          { time: 'T-48:00', action: 'Initial Access', detail: 'Malicious update downloaded by the IT management agent.' },
          { time: 'T-02:00', action: 'Execution', detail: 'Backdoor DLL loaded into memory across 5 client tenants.' },
          { time: 'T-00:15', action: 'C2 Beacon', detail: 'Simultaneous beacons to attacker infrastructure detected globally.' }
        ]
      },
      phase6: {
        playbookName: 'Global Supply Chain Response',
        steps: [
          { title: 'Global IOC Block', description: 'Push C2 domain blocks to all managed tenant firewalls.', actionType: 'containment' },
          { title: 'Isolate Agent', description: 'Use EDR to isolate the compromised IT management service across all fleets.', actionType: 'containment' },
          { title: 'Client Notification', description: 'Auto-generate and distribute executive summaries to affected client CISOs.', actionType: 'escalation' }
        ]
      },
      phase7: {
        approverRole: 'MSSP Global SOC Director',
        approvalPolicy: 'Cross-Tenant Emergency Actions'
      },
      phase8: {
        containmentAction: 'Global IOC blocks applied. Service isolated on 500+ endpoints.',
        recoveryAction: 'Coordinating with the software vendor for clean updates and patches.'
      }
    }
  }
];
