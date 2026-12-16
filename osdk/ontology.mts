import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVictimIntake = defineObject({
  apiName: "VictimIntake",
  displayName: "Victim Intake",
  pluralDisplayName: "Victim Intakes",
  description: "Initial record of a member's cybercrime victim report, capturing incident details and contact information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentSummary: str(),
    incidentDate: ts(),
    memberHandle: str(),
    contactEmail: str(),
    isMinor: bool(),
    intakeTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageAssessment = defineObject({
  apiName: "TriageAssessment",
  displayName: "Triage Assessment",
  pluralDisplayName: "Triage Assessments",
  description: "Automated triage classification of a victim intake record determining urgency and routing path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityScore: int(),
    routingPath: str(),
    triageTimestamp: ts(),
    isUrgent: bool(),
    confidenceLevel: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceItem = defineObject({
  apiName: "EvidenceItem",
  displayName: "Evidence Item",
  pluralDisplayName: "Evidence Items",
  description: "Preserved digital evidence artifact linked to a victim's case for potential law enforcement referral.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    preservationTimestamp: ts(),
    contentDigest: str(),
    chainOfCustodyNotes: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoliceReportDraft = defineObject({
  apiName: "PoliceReportDraft",
  displayName: "Police Report Draft",
  pluralDisplayName: "Police Report Drafts",
  description: "Member-authored draft police report compiled from intake, triage, and evidence records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftContent: str(),
    jurisdiction: str(),
    draftTimestamp: ts(),
    isSubmitted: bool(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryPlan = defineObject({
  apiName: "RecoveryPlan",
  displayName: "Recovery Plan",
  pluralDisplayName: "Recovery Plans",
  description: "Generated account recovery plan with step-by-step instructions for restoring compromised accounts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    recoverySteps: str(),
    estimatedDuration: int(),
    planTimestamp: ts(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportCase = defineObject({
  apiName: "SupportCase",
  displayName: "Support Case",
  pluralDisplayName: "Support Cases",
  description: "Open support case tracking a victim's recovery journey from intake through resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseStatus: str(),
    openedTimestamp: ts(),
    resolvedTimestamp: ts(),
    assignedVolunteer: str(),
    priorityLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasTriageAssessment = defineLink({
  apiName: "hasTriageAssessment",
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
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasEvidenceItem = defineLink({
  apiName: "hasEvidenceItem",
  one: {
    object: objVictimIntake,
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
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportsPoliceReport = defineLink({
  apiName: "supportsPoliceReport",
  one: {
    object: objEvidenceItem,
    metadata: {
      apiName: "supportedReports",
      displayName: "supportedReports",
      pluralDisplayName: "supportedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoliceReportDraft,
    metadata: {
      apiName: "supportingEvidence",
      displayName: "supportingEvidence",
      pluralDisplayName: "supportingEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratesRecoveryPlan = defineLink({
  apiName: "generatesRecoveryPlan",
  one: {
    object: objTriageAssessment,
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
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrackedBySupportCase = defineLink({
  apiName: "trackedBySupportCase",
  one: {
    object: objVictimIntake,
    metadata: {
      apiName: "supportCases",
      displayName: "supportCases",
      pluralDisplayName: "supportCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportCase,
    metadata: {
      apiName: "trackedIntake",
      displayName: "trackedIntake",
      pluralDisplayName: "trackedIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "cybercrimeVictimSupportToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "cybercrimeVictimSupportGovernedRecords",
      displayName: "cybercrimeVictimSupportGovernedRecords",
      pluralDisplayName: "cybercrimeVictimSupportGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVictimIntake,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "cybercrimeVictimSupportToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "cybercrimeVictimSupportDomainItems",
      displayName: "cybercrimeVictimSupportDomainItems",
      pluralDisplayName: "cybercrimeVictimSupportDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVictimIntake,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRunTriageAssessment = defineCreateObjectAction({
  objectType: objTriageAssessment,
  apiName: "run-triage-assessment",
  displayName: "Run Triage Assessment",
  description: "Executes automated triage on a victim intake record to classify severity and determine routing path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityScore: reqInt(),
    routingPath: reqStr(),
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
  description: "Preserves a digital evidence artifact with integrity digest and chain-of-custody tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    preservationTimestamp: reqTs(),
    contentDigest: reqStr(),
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
  description: "Generates a member-authored police report draft from linked intake, triage, and evidence records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftContent: reqStr(),
    jurisdiction: reqStr(),
    draftTimestamp: reqTs(),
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
  description: "Produces a step-by-step account recovery plan based on triage assessment and platform identification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformName: reqStr(),
    recoverySteps: reqStr(),
    estimatedDuration: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenSupportCase = defineCreateObjectAction({
  objectType: objSupportCase,
  apiName: "open-support-case",
  displayName: "Open Support Case",
  description: "Opens a new support case linked to a victim intake for volunteer-assisted recovery tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseStatus: reqStr(),
    openedTimestamp: reqTs(),
    resolvedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
