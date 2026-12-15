export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-131-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textilespinningops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Textile Spinning" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 1311 fibre preparation and spinning operations, covering fibre lots, blend specifications, quality inspections, and material traceability within the reverse-toposort Wave 3 rollout." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-spinning-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FibreLot": "entityId",
  "BlendSpecification": "entityId",
  "QualityInspection": "entityId",
  "MaterialTraceabilityRecord": "entityId",
  "SpinningBatch": "entityId",
  "GovernorApproval": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fibre-lot": {
    "objectType": "FibreLot",
    "primaryKey": "entityId"
  },
  "draft-blend-specification": {
    "objectType": "BlendSpecification",
    "primaryKey": "entityId"
  },
  "schedule-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "complete-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "entityId"
  },
  "commit-traceability-record": {
    "objectType": "MaterialTraceabilityRecord",
    "primaryKey": "entityId"
  },
  "approve-spinning-batch": {
    "objectType": "SpinningBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
