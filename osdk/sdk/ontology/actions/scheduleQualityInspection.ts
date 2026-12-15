import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleQualityInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectRatePercent: {
      displayName: 'DefectRatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    inspectionResult: {
      displayName: 'InspectionResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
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
   * Schedule a quality inspection for a spinning batch, assigning an inspector and target date.
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly inspectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a quality inspection for a spinning batch, assigning an inspector and target date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleQualityInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleQualityInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a quality inspection for a spinning batch, assigning an inspector and target date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} defectRatePercent
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectionResult]
 * @param {ActionParam.PrimitiveType<"string">} [inspectorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleQualityInspection extends ActionDefinition<scheduleQualityInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleQualityInspection';
    description: 'Schedule a quality inspection for a spinning batch, assigning an inspector and target date.';
    displayName: 'Schedule Quality Inspection';
    modifiedEntities: {
      QualityInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleQualityInspection.ParamsDefinition;
    rid: 'ri.action.schedule-quality-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-quality-inspection';

    signatures: scheduleQualityInspection.Signatures;
  };
  apiName: 'scheduleQualityInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-quality-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleQualityInspection: scheduleQualityInspection = {
  apiName: 'scheduleQualityInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-quality-inspection',
  osdkMetadata: $osdkMetadata,
};
