export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tasuke" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tasuke-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cybercrimevictimsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTasuke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tasuke Cybercrime Victim Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for member-authored cybercrime-victim recovery support covering intake, triage, evidence preservation, document drafting, and account recovery workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cybercrime-victim-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VictimIntake": "entityId",
  "TriageAssessment": "entityId",
  "EvidenceItem": "entityId",
  "SupportCase": "entityId",
  "RecoveryPlan": "entityId",
  "PoliceReportDraft": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-support-case": {
    "objectType": "SupportCase",
    "primaryKey": "entityId"
  },
  "run-triage-assessment": {
    "objectType": "TriageAssessment",
    "primaryKey": "entityId"
  },
  "preserve-evidence-item": {
    "objectType": "EvidenceItem",
    "primaryKey": "entityId"
  },
  "generate-recovery-plan": {
    "objectType": "RecoveryPlan",
    "primaryKey": "entityId"
  },
  "draft-police-report": {
    "objectType": "PoliceReportDraft",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
