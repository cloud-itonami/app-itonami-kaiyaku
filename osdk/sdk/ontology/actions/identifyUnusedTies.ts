import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace identifyUnusedTies {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    monthlyCost: {
      displayName: 'MonthlyCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tieId: {
      displayName: 'TieId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tieType: {
      displayName: 'TieType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Scans the member's ledger to identify dormant accounts, unrecognized recurring charges, and unused subscriptions eligible for severance review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly monthlyCost: ActionParam.PrimitiveType<'double'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly tieId: ActionParam.PrimitiveType<'string'>;

    readonly tieType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scans the member's ledger to identify dormant accounts, unrecognized recurring charges, and unused subscriptions eligible for severance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: identifyUnusedTies.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<identifyUnusedTies.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Scans the member's ledger to identify dormant accounts, unrecognized recurring charges, and unused subscriptions eligible for severance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"double">} monthlyCost
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"string">} tieId
 * @param {ActionParam.PrimitiveType<"string">} tieType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface identifyUnusedTies extends ActionDefinition<identifyUnusedTies.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'identifyUnusedTies';
    description: "Scans the member's ledger to identify dormant accounts, unrecognized recurring charges, and unused subscriptions eligible for severance review.";
    displayName: 'Identify Unused Ties';
    modifiedEntities: {
      ServiceTie: {
        created: true;
        modified: false;
      };
    };
    parameters: identifyUnusedTies.ParamsDefinition;
    rid: 'ri.action.identify-unused-ties';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'identify-unused-ties';

    signatures: identifyUnusedTies.Signatures;
  };
  apiName: 'identifyUnusedTies';
  type: 'action';
  unsanitizedApiName: 'identify-unused-ties';
  osdkMetadata: typeof $osdkMetadata;
}

export const identifyUnusedTies: identifyUnusedTies = {
  apiName: 'identifyUnusedTies',
  type: 'action',
  unsanitizedApiName: 'identify-unused-ties',
  osdkMetadata: $osdkMetadata,
};
