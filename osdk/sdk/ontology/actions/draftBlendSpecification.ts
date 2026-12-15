import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftBlendSpecification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blendRatioPercent: {
      displayName: 'BlendRatioPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    twistPerMeter: {
      displayName: 'TwistPerMeter';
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
    yarnCount: {
      displayName: 'YarnCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Create a new blend and count specification with fibre ratios, yarn count, and twist parameters.
   */
  export interface Params {
    readonly blendRatioPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly twistPerMeter: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yarnCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new blend and count specification with fibre ratios, yarn count, and twist parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftBlendSpecification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftBlendSpecification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new blend and count specification with fibre ratios, yarn count, and twist parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} blendRatioPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} twistPerMeter
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} yarnCount
 */
export interface draftBlendSpecification extends ActionDefinition<draftBlendSpecification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftBlendSpecification';
    description: 'Create a new blend and count specification with fibre ratios, yarn count, and twist parameters.';
    displayName: 'Draft Blend Specification';
    modifiedEntities: {
      BlendSpecification: {
        created: true;
        modified: false;
      };
    };
    parameters: draftBlendSpecification.ParamsDefinition;
    rid: 'ri.action.draft-blend-specification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-blend-specification';

    signatures: draftBlendSpecification.Signatures;
  };
  apiName: 'draftBlendSpecification';
  type: 'action';
  unsanitizedApiName: 'draft-blend-specification';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftBlendSpecification: draftBlendSpecification = {
  apiName: 'draftBlendSpecification',
  type: 'action',
  unsanitizedApiName: 'draft-blend-specification',
  osdkMetadata: $osdkMetadata,
};
