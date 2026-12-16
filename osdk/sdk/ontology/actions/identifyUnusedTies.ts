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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isUnused: {
      displayName: 'IsUnused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActivityTimestamp: {
      displayName: 'LastActivityTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    monthlyCost: {
      displayName: 'MonthlyCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serviceProvider: {
      displayName: 'ServiceProvider';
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
   * Scans a member's service ties and flags those determined to be unused or redundant based on activity analysis and cost-benefit evaluation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActivityTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly monthlyCost: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceProvider: ActionParam.PrimitiveType<'string'>;

    readonly tieType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scans a member's service ties and flags those determined to be unused or redundant based on activity analysis and cost-benefit evaluation.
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
 * Scans a member's service ties and flags those determined to be unused or redundant based on activity analysis and cost-benefit evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnused]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActivityTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} monthlyCost
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} serviceProvider
 * @param {ActionParam.PrimitiveType<"string">} tieType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface identifyUnusedTies extends ActionDefinition<identifyUnusedTies.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'identifyUnusedTies';
    description: "Scans a member's service ties and flags those determined to be unused or redundant based on activity analysis and cost-benefit evaluation.";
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
