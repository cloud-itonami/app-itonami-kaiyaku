import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberAccount } from './MemberAccount.js';
import type { SeverancePlan } from './SeverancePlan.js';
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

export namespace ServiceTie {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSeenAt'
    | 'memberId'
    | 'monthlyCost'
    | 'providerName'
    | 'tieId'
    | 'tieType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringPlans: SeverancePlan.ObjectSet;
    readonly memberAccount: $SingleLinkAccessor<MemberAccount>;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonthlyCost'
     */
    readonly monthlyCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderName'
     */
    readonly providerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TieId'
     */
    readonly tieId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TieType'
     */
    readonly tieType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ServiceTie, ServiceTie.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceTie.Props = keyof ServiceTie.Props,
  > = $Osdk.Instance<ServiceTie, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceTie.Props = keyof ServiceTie.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceTie extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceTie';
  primaryKeyApiName: 'tieId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceTie.ObjectSet;
    props: ServiceTie.Props;
    linksType: ServiceTie.Links;
    strictProps: ServiceTie.StrictProps;
    requiredProps: 'tieId';
    apiName: 'ServiceTie';
    description: "A registered edge-primary ledger entry representing a member's active or dormant connection to an external service provider.";
    displayName: 'Service Tie (縁)';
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
      coveringPlans: $ObjectMetadata.Link<SeverancePlan, true>;
      memberAccount: $ObjectMetadata.Link<MemberAccount, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tieId';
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonthlyCost'
       */
      monthlyCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderName'
       */
      providerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieId'
       */
      tieId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TieType'
       */
      tieType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ServiceTie';
    status: 'ACTIVE';
    titleProperty: 'tieId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceTie = {
  type: 'object',
  apiName: 'ServiceTie',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tieId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceTie',
  },
} satisfies ServiceTie & { internalDoNotUseMetadata: { rid: string } } as ServiceTie;
