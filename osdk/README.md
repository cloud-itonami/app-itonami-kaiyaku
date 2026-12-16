<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kaiyaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kaiyaku-v1`
- **Display Name**: Kaiyaku Service-Tie Severance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kaiyakuServiceTieSeveranceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kaiyakuServiceTieSeveranceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MemberAccount` (PK: `entityId`) — A member's own-account identity record within the organism, serving as the root entity for all service-tie discovery and severance operations.
- `ServiceTie` (PK: `entityId`) — An edge-primary ledger record representing a specific service relationship (subscription, dormant account, card billing, SSO/payment dependency) between a member and an external se
- `SeverancePlan` (PK: `entityId`) — A dry-run plan identifying which service ties are candidates for severance, prepared for member approval before any live cancellation occurs.
- `CancellationProcedure` (PK: `entityId`) — A governed procedure record defining the safe steps required to sever a specific service tie, including required member signatures and Council gates.
- `AuditReceipt` (PK: `entityId`) — An immutable audit record capturing the outcome of a severance execution, including verification status and tamper-evident digest.
- `CapabilityIssue` (PK: `entityId`) — A record of a capability issued to an executor agent, governing what actions the agent is authorized to perform within the organism.
