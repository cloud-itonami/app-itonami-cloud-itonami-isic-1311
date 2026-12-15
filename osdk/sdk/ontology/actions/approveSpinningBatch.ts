import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSpinningBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isRoboticsEnabled: {
      displayName: 'IsRoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outputWeightKg: {
      displayName: 'OutputWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a spinning batch for governor approval before production commencement.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outputWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a spinning batch for governor approval before production commencement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSpinningBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSpinningBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a spinning batch for governor approval before production commencement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoboticsEnabled]
 * @param {ActionParam.PrimitiveType<"double">} outputWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSpinningBatch extends ActionDefinition<approveSpinningBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSpinningBatch';
    description: 'Submit a spinning batch for governor approval before production commencement.';
    displayName: 'Approve Spinning Batch';
    modifiedEntities: {
      SpinningBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSpinningBatch.ParamsDefinition;
    rid: 'ri.action.approve-spinning-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-spinning-batch';

    signatures: approveSpinningBatch.Signatures;
  };
  apiName: 'approveSpinningBatch';
  type: 'action';
  unsanitizedApiName: 'approve-spinning-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSpinningBatch: approveSpinningBatch = {
  apiName: 'approveSpinningBatch',
  type: 'action',
  unsanitizedApiName: 'approve-spinning-batch',
  osdkMetadata: $osdkMetadata,
};
