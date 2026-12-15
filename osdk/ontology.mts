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
  description: "Common governed interface for cloud-itonami/app-itonami-kaiyaku under ADR-2608130100 and ADR-0093.",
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

export const objServiceTie = defineObject({
  apiName: "ServiceTie",
  displayName: "Service Tie (縁)",
  pluralDisplayName: "Service Tie (縁)s",
  description: "A registered edge-primary ledger entry representing a member's active or dormant connection to an external service provider.",
  primaryKeyPropertyApiName: "tieId",
  titlePropertyApiName: "tieId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tieId: str(),
    providerName: str(),
    tieType: str(),
    monthlyCost: dbl(),
    isActive: bool(),
    lastSeenAt: ts(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeverancePlan = defineObject({
  apiName: "SeverancePlan",
  displayName: "Severance Plan (縁切り計画)",
  pluralDisplayName: "Severance Plan (縁切り計画)s",
  description: "A dry-run execution plan prepared for member approval before any live cancellation is attempted.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    status: str(),
    riskScore: int(),
    isDryRun: bool(),
    tieId: str(),
    issueId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberAccount = defineObject({
  apiName: "MemberAccount",
  displayName: "Member Account (会員)",
  pluralDisplayName: "Member Account (会員)s",
  description: "The Tamaki organism member whose own-account service ties are subject to severance governance.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    displayName: str(),
    signatureRequired: bool(),
    councilGateStatus: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCancellationProcedure = defineObject({
  apiName: "CancellationProcedure",
  displayName: "Cancellation Procedure (解約手順)",
  pluralDisplayName: "Cancellation Procedure (解約手順)s",
  description: "A reusable, versioned procedure template for severing a specific type of service tie.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureName: str(),
    applicableTieType: str(),
    stepCount: int(),
    isReversible: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditReceipt = defineObject({
  apiName: "AuditReceipt",
  displayName: "Audit Receipt (監査領収書)",
  pluralDisplayName: "Audit Receipt (監査領収書)s",
  description: "An immutable ledger receipt recording the outcome of a severance execution or audit pass.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    outcome: str(),
    totalSavings: dbl(),
    issuedAt: ts(),
    isVerified: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapabilityIssue = defineObject({
  apiName: "CapabilityIssue",
  displayName: "Capability Issue (能力発行)",
  pluralDisplayName: "Capability Issue (能力発行)s",
  description: "A governed capability token issued to an agent or executor for performing authorized severance operations.",
  primaryKeyPropertyApiName: "issueId",
  titlePropertyApiName: "issueId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issueId: str(),
    issuedTo: str(),
    scope: str(),
    expiresAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberHasServiceTie = defineLink({
  apiName: "memberHasServiceTie",
  one: {
    object: objMemberAccount,
    metadata: {
      apiName: "serviceTies",
      displayName: "serviceTies",
      pluralDisplayName: "serviceTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceTie,
    metadata: {
      apiName: "memberAccount",
      displayName: "memberAccount",
      pluralDisplayName: "memberAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkServiceTieCoveredByPlan = defineLink({
  apiName: "serviceTieCoveredByPlan",
  one: {
    object: objServiceTie,
    metadata: {
      apiName: "coveringPlans",
      displayName: "coveringPlans",
      pluralDisplayName: "coveringPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverancePlan,
    metadata: {
      apiName: "serviceTie",
      displayName: "serviceTie",
      pluralDisplayName: "serviceTie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tieId",
});

export const linkPlanUsesProcedure = defineLink({
  apiName: "planUsesProcedure",
  one: {
    object: objSeverancePlan,
    metadata: {
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCancellationProcedure,
    metadata: {
      apiName: "plan",
      displayName: "plan",
      pluralDisplayName: "plan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkPlanProducesReceipt = defineLink({
  apiName: "planProducesReceipt",
  one: {
    object: objSeverancePlan,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditReceipt,
    metadata: {
      apiName: "plan",
      displayName: "plan",
      pluralDisplayName: "plan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCapabilityAuthorizesPlan = defineLink({
  apiName: "capabilityAuthorizesPlan",
  one: {
    object: objCapabilityIssue,
    metadata: {
      apiName: "authorizedPlans",
      displayName: "authorizedPlans",
      pluralDisplayName: "authorizedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverancePlan,
    metadata: {
      apiName: "capabilityIssue",
      displayName: "capabilityIssue",
      pluralDisplayName: "capabilityIssue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issueId",
});

export const actionIdentifyUnusedTies = defineCreateObjectAction({
  objectType: objServiceTie,
  apiName: "identify-unused-ties",
  displayName: "Identify Unused Ties",
  description: "Scans the member's ledger to identify dormant accounts, unrecognized recurring charges, and unused subscriptions eligible for severance review.",
  status: "active",
  parameterConfiguration: {
    tieId: reqStr(),
    providerName: reqStr(),
    tieType: reqStr(),
    monthlyCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateDryRunPlan = defineCreateObjectAction({
  objectType: objSeverancePlan,
  apiName: "generate-dry-run-plan",
  displayName: "Generate Dry-Run Plan",
  description: "Creates a new severance plan in draft status with computed risk scores for the selected service ties, without executing any live cancellation.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    status: reqStr(),
    riskScore: reqInt(),
    isDryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSeverancePlan = defineCreateObjectAction({
  objectType: objSeverancePlan,
  apiName: "approve-severance-plan",
  displayName: "Approve Severance Plan",
  description: "Transitions a draft plan to approved status after member signature verification and Council gate clearance.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    status: reqStr(),
    riskScore: reqInt(),
    isDryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSeverance = defineCreateObjectAction({
  objectType: objSeverancePlan,
  apiName: "execute-severance",
  displayName: "Execute Severance",
  description: "Runs the approved plan's cancellation procedures against the target service ties, producing an audit receipt upon completion.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    status: reqStr(),
    riskScore: reqInt(),
    isDryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueExecutorCapability = defineCreateObjectAction({
  objectType: objCapabilityIssue,
  apiName: "issue-executor-capability",
  displayName: "Issue Executor Capability",
  description: "Issues a time-bounded capability token to an authorized agent for performing scoped severance operations.",
  status: "active",
  parameterConfiguration: {
    issueId: reqStr(),
    issuedTo: reqStr(),
    scope: reqStr(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditReceipt = defineCreateObjectAction({
  objectType: objAuditReceipt,
  apiName: "verify-audit-receipt",
  displayName: "Verify Audit Receipt",
  description: "Independently verifies the integrity and correctness of an audit receipt against the vault ledger and source datoms.",
  status: "active",
  parameterConfiguration: {
    receiptId: reqStr(),
    outcome: reqStr(),
    totalSavings: reqDbl(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
