import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tasuke under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVictimIntake = defineObject({
  apiName: "VictimIntake",
  displayName: "Victim Intake Record",
  pluralDisplayName: "Victim Intake Records",
  description: "Initial record capturing a member's cybercrime victimization report and contact details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberHandle: str(),
    incidentSummary: str(),
    incidentTimestamp: ts(),
    reporterTimestamp: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageAssessment = defineObject({
  apiName: "TriageAssessment",
  displayName: "Triage Assessment",
  pluralDisplayName: "Triage Assessments",
  description: "Automated or manual triage classification of a victim intake based on severity and recovery pathway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityScore: int(),
    recoveryPathway: str(),
    triageTimestamp: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceItem = defineObject({
  apiName: "EvidenceItem",
  displayName: "Evidence Item",
  pluralDisplayName: "Evidence Items",
  description: "Preserved digital evidence artifact linked to a victim's case for potential law-enforcement referral.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    hashDigest: str(),
    capturedTimestamp: ts(),
    preservationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportCase = defineObject({
  apiName: "SupportCase",
  displayName: "Support Case",
  pluralDisplayName: "Support Cases",
  description: "Top-level case record aggregating all activities, evidence, and recovery plans for a single victim.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseStatus: str(),
    openedTimestamp: ts(),
    closedTimestamp: ts(),
    priorityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryPlan = defineObject({
  apiName: "RecoveryPlan",
  displayName: "Recovery Plan",
  pluralDisplayName: "Recovery Plans",
  description: "Actionable recovery plan outlining steps for account restoration, identity protection, or platform remediation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planType: str(),
    stepCount: int(),
    createdTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoliceReportDraft = defineObject({
  apiName: "PoliceReportDraft",
  displayName: "Police Report Draft",
  pluralDisplayName: "Police Report Drafts",
  description: "Member-authored draft of a law-enforcement report compiled from case evidence and intake data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    draftTimestamp: ts(),
    evidenceCount: int(),
    isSubmitted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasIntake = defineLink({
  apiName: "caseHasIntake",
  one: {
    object: objSupportCase,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVictimIntake,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeHasTriage = defineLink({
  apiName: "intakeHasTriage",
  one: {
    object: objVictimIntake,
    metadata: {
      apiName: "triageAssessments",
      displayName: "triageAssessments",
      pluralDisplayName: "triageAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageAssessment,
    metadata: {
      apiName: "parentIntake",
      displayName: "parentIntake",
      pluralDisplayName: "parentIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasEvidence = defineLink({
  apiName: "caseHasEvidence",
  one: {
    object: objSupportCase,
    metadata: {
      apiName: "evidenceItems",
      displayName: "evidenceItems",
      pluralDisplayName: "evidenceItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceItem,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasRecoveryPlan = defineLink({
  apiName: "caseHasRecoveryPlan",
  one: {
    object: objSupportCase,
    metadata: {
      apiName: "recoveryPlans",
      displayName: "recoveryPlans",
      pluralDisplayName: "recoveryPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryPlan,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasReportDraft = defineLink({
  apiName: "caseHasReportDraft",
  one: {
    object: objSupportCase,
    metadata: {
      apiName: "reportDrafts",
      displayName: "reportDrafts",
      pluralDisplayName: "reportDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoliceReportDraft,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenSupportCase = defineCreateObjectAction({
  objectType: objSupportCase,
  apiName: "open-support-case",
  displayName: "Open Support Case",
  description: "Creates a new support case from a victim intake record, initializing the case lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseStatus: reqStr(),
    openedTimestamp: reqTs(),
    closedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTriageAssessment = defineCreateObjectAction({
  objectType: objTriageAssessment,
  apiName: "run-triage-assessment",
  displayName: "Run Triage Assessment",
  description: "Executes the triage state machine to classify severity and recommend a recovery pathway.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityScore: reqInt(),
    recoveryPathway: reqStr(),
    triageTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPreserveEvidenceItem = defineCreateObjectAction({
  objectType: objEvidenceItem,
  apiName: "preserve-evidence-item",
  displayName: "Preserve Evidence Item",
  description: "Seals and hashes a digital evidence artifact, linking it to the support case for preservation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    hashDigest: reqStr(),
    capturedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRecoveryPlan = defineCreateObjectAction({
  objectType: objRecoveryPlan,
  apiName: "generate-recovery-plan",
  displayName: "Generate Recovery Plan",
  description: "Produces a step-by-step recovery plan based on the triage pathway and case context.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planType: reqStr(),
    stepCount: reqInt(),
    createdTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftPoliceReport = defineCreateObjectAction({
  objectType: objPoliceReportDraft,
  apiName: "draft-police-report",
  displayName: "Draft Police Report",
  description: "Compiles evidence and intake data into a member-authored law-enforcement report draft.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdiction: reqStr(),
    draftTimestamp: reqTs(),
    evidenceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
