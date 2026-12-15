export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kaiyaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kaiyaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaiyakuservicetieseverance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaiyaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kaiyaku Service-Tie Severance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for identifying, planning, and executing member-approved service-tie severances (subscription cancellations, dormant accounts, unrecognized recurring charges) within the Tamaki-cente" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kaiyaku-service-tie-severance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceTie": "tieId",
  "SeverancePlan": "planId",
  "MemberAccount": "memberId",
  "CancellationProcedure": "procedureId",
  "AuditReceipt": "receiptId",
  "CapabilityIssue": "issueId"
} as const;
export const ACTION_BINDINGS = {
  "identify-unused-ties": {
    "objectType": "ServiceTie",
    "primaryKey": "tieId"
  },
  "generate-dry-run-plan": {
    "objectType": "SeverancePlan",
    "primaryKey": "planId"
  },
  "approve-severance-plan": {
    "objectType": "SeverancePlan",
    "primaryKey": "planId"
  },
  "execute-severance": {
    "objectType": "SeverancePlan",
    "primaryKey": "planId"
  },
  "issue-executor-capability": {
    "objectType": "CapabilityIssue",
    "primaryKey": "issueId"
  },
  "verify-audit-receipt": {
    "objectType": "AuditReceipt",
    "primaryKey": "receiptId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
