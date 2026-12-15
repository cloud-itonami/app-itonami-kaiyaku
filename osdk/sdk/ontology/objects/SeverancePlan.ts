import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceTie } from './ServiceTie.js';
import type { CancellationProcedure } from './CancellationProcedure.js';
import type { AuditReceipt } from './AuditReceipt.js';
import type { CapabilityIssue } from './CapabilityIssue.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SeverancePlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDryRun'
    | 'issueId'
    | 'planId'
    | 'riskScore'
    | 'status'
    | 'tieId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capabilityIssue: $SingleLinkAccessor<CapabilityIssue>;
    readonly procedures: CancellationProcedure.ObjectSet;
    readonly receipts: AuditReceipt.ObjectSet;
    readonly serviceTie: $SingleLinkAccessor<ServiceTie>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDryRun'
     */
    readonly isDryRun: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueId'
     */
    readonly issueId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RiskScore'
     */
    readonly riskScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TieId'
     */
    readonly tieId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeverancePlan, SeverancePlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverancePlan.Props = keyof SeverancePlan.Props,
  > = $Osdk.Instance<SeverancePlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverancePlan.Props = keyof SeverancePlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeverancePlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeverancePlan';
  primaryKeyApiName: 'planId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeverancePlan.ObjectSet;
    props: SeverancePlan.Props;
    linksType: SeverancePlan.Links;
    strictProps: SeverancePlan.StrictProps;
    requiredProps: 'planId';
    apiName: 'SeverancePlan';
    description: 'A dry-run execution plan prepared for member approval before any live cancellation is attempted.';
    displayName: 'Severance Plan (縁切り計画)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      capabilityIssue: $ObjectMetadata.Link<CapabilityIssue, false>;
      procedures: $ObjectMetadata.Link<CancellationProcedure, true>;
      receipts: $ObjectMetadata.Link<AuditReceipt, true>;
      serviceTie: $ObjectMetadata.Link<ServiceTie, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'planId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDryRun'
       */
      isDryRun: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueId'
       */
      issueId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskScore'
       */
      riskScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieId'
       */
      tieId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SeverancePlan';
    status: 'ACTIVE';
    titleProperty: 'planId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeverancePlan = {
  type: 'object',
  apiName: 'SeverancePlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'planId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeverancePlan',
  },
} satisfies SeverancePlan & { internalDoNotUseMetadata: { rid: string } } as SeverancePlan;
