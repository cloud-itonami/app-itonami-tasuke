<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tasuke — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tasuke-v1`
- **Display Name**: Tasuke (助) — Cybercrime Victim Recovery Support
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cybercrimeVictimSupportToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cybercrimeVictimSupportToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VictimIntake` (PK: `entityId`) — Initial record of a member's cybercrime victim report, capturing incident details and contact information.
- `TriageAssessment` (PK: `entityId`) — Automated triage classification of a victim intake record determining urgency and routing path.
- `EvidenceItem` (PK: `entityId`) — Preserved digital evidence artifact linked to a victim's case for potential law enforcement referral.
- `PoliceReportDraft` (PK: `entityId`) — Member-authored draft police report compiled from intake, triage, and evidence records.
- `RecoveryPlan` (PK: `entityId`) — Generated account recovery plan with step-by-step instructions for restoring compromised accounts.
- `SupportCase` (PK: `entityId`) — Open support case tracking a victim's recovery journey from intake through resolution.
