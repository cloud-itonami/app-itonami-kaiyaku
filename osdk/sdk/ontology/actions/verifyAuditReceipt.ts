import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAuditReceipt {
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receiptId: {
      displayName: 'ReceiptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSavings: {
      displayName: 'TotalSavings';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Independently verifies the integrity and correctness of an audit receipt against the vault ledger and source datoms.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly receiptId: ActionParam.PrimitiveType<'string'>;

    readonly totalSavings: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently verifies the integrity and correctness of an audit receipt against the vault ledger and source datoms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAuditReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAuditReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently verifies the integrity and correctness of an audit receipt against the vault ledger and source datoms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} receiptId
 * @param {ActionParam.PrimitiveType<"double">} totalSavings
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAuditReceipt extends ActionDefinition<verifyAuditReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAuditReceipt';
    description: 'Independently verifies the integrity and correctness of an audit receipt against the vault ledger and source datoms.';
    displayName: 'Verify Audit Receipt';
    modifiedEntities: {
      AuditReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAuditReceipt.ParamsDefinition;
    rid: 'ri.action.verify-audit-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-audit-receipt';

    signatures: verifyAuditReceipt.Signatures;
  };
  apiName: 'verifyAuditReceipt';
  type: 'action';
  unsanitizedApiName: 'verify-audit-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAuditReceipt: verifyAuditReceipt = {
  apiName: 'verifyAuditReceipt',
  type: 'action',
  unsanitizedApiName: 'verify-audit-receipt',
  osdkMetadata: $osdkMetadata,
};
