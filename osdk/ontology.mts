import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1311 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFibreLot = defineObject({
  apiName: "FibreLot",
  displayName: "Fibre Lot",
  pluralDisplayName: "Fibre Lots",
  description: "A physical lot of raw textile fibre received at the spinning facility, tracked from intake through carding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originRegion: str(),
    fibreType: str(),
    weightKg: dbl(),
    intakeTimestamp: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlendSpecification = defineObject({
  apiName: "BlendSpecification",
  displayName: "Blend & Count Specification",
  pluralDisplayName: "Blend & Count Specifications",
  description: "A specification defining fibre blend ratios, yarn count, and twist parameters for a production run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blendRatioPercent: dbl(),
    yarnCount: int(),
    twistPerMeter: dbl(),
    draftedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A scheduled or completed quality inspection event for a spinning batch, recording pass/fail and defect metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    defectRatePercent: dbl(),
    inspectionResult: str(),
    inspectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialTraceabilityRecord = defineObject({
  apiName: "MaterialTraceabilityRecord",
  displayName: "Material Traceability Record",
  pluralDisplayName: "Material Traceability Records",
  description: "An immutable audit-ledger entry linking a finished yarn batch back to its source fibre lots and processing steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchId: str(),
    sourceLotIds: str(),
    processingChain: str(),
    ledgerHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpinningBatch = defineObject({
  apiName: "SpinningBatch",
  displayName: "Spinning Batch",
  pluralDisplayName: "Spinning Batchs",
  description: "A production batch of yarn produced under a specific blend specification, tracked through the spinning lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    outputWeightKg: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    isRoboticsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval",
  pluralDisplayName: "Governor Approvals",
  description: "An approval or rejection decision issued by the textile-spinning-governor for a specific operational action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetActionType: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFibreLotContainsBlendSpec = defineLink({
  apiName: "fibreLotContainsBlendSpec",
  one: {
    object: objFibreLot,
    metadata: {
      apiName: "blendSpecifications",
      displayName: "blendSpecifications",
      pluralDisplayName: "blendSpecifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlendSpecification,
    metadata: {
      apiName: "sourceFibreLots",
      displayName: "sourceFibreLots",
      pluralDisplayName: "sourceFibreLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpinningBatchUsesBlendSpec = defineLink({
  apiName: "spinningBatchUsesBlendSpec",
  one: {
    object: objSpinningBatch,
    metadata: {
      apiName: "blendSpecifications",
      displayName: "blendSpecifications",
      pluralDisplayName: "blendSpecifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlendSpecification,
    metadata: {
      apiName: "spinningBatches",
      displayName: "spinningBatches",
      pluralDisplayName: "spinningBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpinningBatchHasInspection = defineLink({
  apiName: "spinningBatchHasInspection",
  one: {
    object: objSpinningBatch,
    metadata: {
      apiName: "qualityInspections",
      displayName: "qualityInspections",
      pluralDisplayName: "qualityInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "spinningBatch",
      displayName: "spinningBatch",
      pluralDisplayName: "spinningBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpinningBatchHasTraceability = defineLink({
  apiName: "spinningBatchHasTraceability",
  one: {
    object: objSpinningBatch,
    metadata: {
      apiName: "traceabilityRecords",
      displayName: "traceabilityRecords",
      pluralDisplayName: "traceabilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialTraceabilityRecord,
    metadata: {
      apiName: "spinningBatch",
      displayName: "spinningBatch",
      pluralDisplayName: "spinningBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovalGatesAction = defineLink({
  apiName: "governorApprovalGatesAction",
  one: {
    object: objGovernorApproval,
    metadata: {
      apiName: "governedSpinningBatches",
      displayName: "governedSpinningBatches",
      pluralDisplayName: "governedSpinningBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpinningBatch,
    metadata: {
      apiName: "governorApprovals",
      displayName: "governorApprovals",
      pluralDisplayName: "governorApprovals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFibreLot = defineCreateObjectAction({
  objectType: objFibreLot,
  apiName: "register-fibre-lot",
  displayName: "Register Fibre Lot",
  description: "Log a new raw fibre lot at intake, recording origin, weight, fibre type, and certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originRegion: reqStr(),
    fibreType: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftBlendSpecification = defineCreateObjectAction({
  objectType: objBlendSpecification,
  apiName: "draft-blend-specification",
  displayName: "Draft Blend Specification",
  description: "Create a new blend and count specification with fibre ratios, yarn count, and twist parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blendRatioPercent: reqDbl(),
    yarnCount: reqInt(),
    twistPerMeter: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "schedule-quality-inspection",
  displayName: "Schedule Quality Inspection",
  description: "Schedule a quality inspection for a spinning batch, assigning an inspector and target date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    defectRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "complete-quality-inspection",
  displayName: "Complete Quality Inspection",
  description: "Record the completion of an inspection with defect rate and pass/fail result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    defectRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitTraceabilityRecord = defineCreateObjectAction({
  objectType: objMaterialTraceabilityRecord,
  apiName: "commit-traceability-record",
  displayName: "Commit Traceability Record",
  description: "Write an immutable audit-ledger entry linking a finished batch to its source fibre lots and processing chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchId: reqStr(),
    sourceLotIds: reqStr(),
    processingChain: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSpinningBatch = defineCreateObjectAction({
  objectType: objSpinningBatch,
  apiName: "approve-spinning-batch",
  displayName: "Approve Spinning Batch",
  description: "Submit a spinning batch for governor approval before production commencement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    outputWeightKg: reqDbl(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
