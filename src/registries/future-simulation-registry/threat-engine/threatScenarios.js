export const threatScenarios = {
  'banking-rdp-bruteforce': {
    id: "banking-rdp-bruteforce",
    industry: "banking",
    title: "RDP Brute Force Attempt",
    target: "Core Banking Server",
    environment: "Core Banking Environment",
    assetClass: "PCI-DSS Sensitive Asset",
    businessRisk: "Credential compromise could expose financial systems.",
    sourceIp: "185.12.44.21",
    username: "admin",
    failedAttempts: 50,
    severity: "High",
    detectionType: "Brute Force",
    aiMode: "Autonomous Triage Ready",
    governanceNote: "Blocking action will require approval before execution."
  }
};
