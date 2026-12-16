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

export const objMemberAccount = defineObject({
  apiName: "MemberAccount",
  displayName: "Member Account",
  pluralDisplayName: "Member Accounts",
  description: "A member's own-account identity record within the organism, serving as the root entity for all service-tie discovery and severance operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    registrationTimestamp: ts(),
    accountStatus: str(),
    severanceEligible: bool(),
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

export const objServiceTie = defineObject({
  apiName: "ServiceTie",
  displayName: "Service Tie",
  pluralDisplayName: "Service Ties",
  description: "An edge-primary ledger record representing a specific service relationship (subscription, dormant account, card billing, SSO/payment dependency) between a member and an external se",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceProvider: str(),
    tieType: str(),
    monthlyCost: dbl(),
    lastActivityTimestamp: ts(),
    isUnused: bool(),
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

export const objSeverancePlan = defineObject({
  apiName: "SeverancePlan",
  displayName: "Severance Plan",
  pluralDisplayName: "Severance Plans",
  description: "A dry-run plan identifying which service ties are candidates for severance, prepared for member approval before any live cancellation occurs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    candidateTieCount: int(),
    estimatedSavings: dbl(),
    generatedTimestamp: ts(),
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

export const objCancellationProcedure = defineObject({
  apiName: "CancellationProcedure",
  displayName: "Cancellation Procedure",
  pluralDisplayName: "Cancellation Procedures",
  description: "A governed procedure record defining the safe steps required to sever a specific service tie, including required member signatures and Council gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureType: str(),
    requiresMemberSignature: bool(),
    requiresCouncilGate: bool(),
    maxRetryAttempts: int(),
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

export const objAuditReceipt = defineObject({
  apiName: "AuditReceipt",
  displayName: "Audit Receipt",
  pluralDisplayName: "Audit Receipts",
  description: "An immutable audit record capturing the outcome of a severance execution, including verification status and tamper-evident digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationStatus: str(),
    executionTimestamp: ts(),
    receiptDigest: str(),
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

export const objCapabilityIssue = defineObject({
  apiName: "CapabilityIssue",
  displayName: "Capability Issue",
  pluralDisplayName: "Capability Issues",
  description: "A record of a capability issued to an executor agent, governing what actions the agent is authorized to perform within the organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityScope: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    isActive: bool(),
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
  manyForeignKeyProperty: "entityId",
});

export const linkSeverancePlanCoversServiceTie = defineLink({
  apiName: "severancePlanCoversServiceTie",
  one: {
    object: objSeverancePlan,
    metadata: {
      apiName: "coveredTies",
      displayName: "coveredTies",
      pluralDisplayName: "coveredTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceTie,
    metadata: {
      apiName: "severancePlan",
      displayName: "severancePlan",
      pluralDisplayName: "severancePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceTieHasCancellationProcedure = defineLink({
  apiName: "serviceTieHasCancellationProcedure",
  one: {
    object: objServiceTie,
    metadata: {
      apiName: "cancellationProcedures",
      displayName: "cancellationProcedures",
      pluralDisplayName: "cancellationProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCancellationProcedure,
    metadata: {
      apiName: "serviceTie",
      displayName: "serviceTie",
      pluralDisplayName: "serviceTie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeverancePlanProducesAuditReceipt = defineLink({
  apiName: "severancePlanProducesAuditReceipt",
  one: {
    object: objSeverancePlan,
    metadata: {
      apiName: "auditReceipts",
      displayName: "auditReceipts",
      pluralDisplayName: "auditReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditReceipt,
    metadata: {
      apiName: "severancePlan",
      displayName: "severancePlan",
      pluralDisplayName: "severancePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapabilityIssueAuthorizesSeverancePlan = defineLink({
  apiName: "capabilityIssueAuthorizesSeverancePlan",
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kaiyakuServiceTieSeveranceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kaiyakuServiceTieSeveranceGovernedRecords",
      displayName: "kaiyakuServiceTieSeveranceGovernedRecords",
      pluralDisplayName: "kaiyakuServiceTieSeveranceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberAccount,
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
  apiName: "kaiyakuServiceTieSeveranceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kaiyakuServiceTieSeveranceDomainItems",
      displayName: "kaiyakuServiceTieSeveranceDomainItems",
      pluralDisplayName: "kaiyakuServiceTieSeveranceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberAccount,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateDryRunPlan = defineCreateObjectAction({
  objectType: objSeverancePlan,
  apiName: "generate-dry-run-plan",
  displayName: "Generate Dry-Run Plan",
  description: "Analyzes a member's service ties and produces a dry-run severance plan identifying unused or redundant ties without executing any live cancellation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    candidateTieCount: reqInt(),
    estimatedSavings: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIdentifyUnusedTies = defineCreateObjectAction({
  objectType: objServiceTie,
  apiName: "identify-unused-ties",
  displayName: "Identify Unused Ties",
  description: "Scans a member's service ties and flags those determined to be unused or redundant based on activity analysis and cost-benefit evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceProvider: reqStr(),
    tieType: reqStr(),
    monthlyCost: reqDbl(),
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
  description: "Records member approval of a severance plan, transitioning its status from pending-approval to approved and enabling execution eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    candidateTieCount: reqInt(),
    estimatedSavings: reqDbl(),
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
  description: "Initiates the governed severance execution for an approved plan, enforcing member signature and Council gate requirements before any live cancellation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    candidateTieCount: reqInt(),
    estimatedSavings: reqDbl(),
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
  description: "Validates the tamper-evident digest of an audit receipt to confirm the integrity of the severance execution record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    executionTimestamp: reqTs(),
    receiptDigest: reqStr(),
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
  description: "Issues a scoped capability to an executor agent, defining whether it may perform read-only analysis, dry-run planning, or full execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityScope: reqStr(),
    issuedTimestamp: reqTs(),
    expiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
