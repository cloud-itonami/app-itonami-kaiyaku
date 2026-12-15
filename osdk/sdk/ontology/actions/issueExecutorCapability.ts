import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueExecutorCapability {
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTo: {
      displayName: 'IssuedTo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueId: {
      displayName: 'IssueId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scope: {
      displayName: 'Scope';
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
   * Issues a time-bounded capability token to an authorized agent for performing scoped severance operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTo: ActionParam.PrimitiveType<'string'>;

    readonly issueId: ActionParam.PrimitiveType<'string'>;

    readonly scope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a time-bounded capability token to an authorized agent for performing scoped severance operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueExecutorCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueExecutorCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a time-bounded capability token to an authorized agent for performing scoped severance operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} issuedTo
 * @param {ActionParam.PrimitiveType<"string">} issueId
 * @param {ActionParam.PrimitiveType<"string">} scope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueExecutorCapability extends ActionDefinition<issueExecutorCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueExecutorCapability';
    description: 'Issues a time-bounded capability token to an authorized agent for performing scoped severance operations.';
    displayName: 'Issue Executor Capability';
    modifiedEntities: {
      CapabilityIssue: {
        created: true;
        modified: false;
      };
    };
    parameters: issueExecutorCapability.ParamsDefinition;
    rid: 'ri.action.issue-executor-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-executor-capability';

    signatures: issueExecutorCapability.Signatures;
  };
  apiName: 'issueExecutorCapability';
  type: 'action';
  unsanitizedApiName: 'issue-executor-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueExecutorCapability: issueExecutorCapability = {
  apiName: 'issueExecutorCapability',
  type: 'action',
  unsanitizedApiName: 'issue-executor-capability',
  osdkMetadata: $osdkMetadata,
};
