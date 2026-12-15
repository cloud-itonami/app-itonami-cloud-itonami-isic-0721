export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0721" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-072-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uraniumthoriumoreminingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0721" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uranium & Thorium Ore Mining Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 0721 — the extraction and coordination of uranium- and thorium-bearing ore from mine sites through to shippable concentrate, with radiation-safety and environmental-st" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/uranium-thorium-ore-mining-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OreDeposit": "entityId",
  "MineSite": "entityId",
  "ExtractionPhase": "entityId",
  "ConcentrateBatch": "entityId",
  "RadiationSafetyRecord": "entityId",
  "EnvironmentalStewardshipLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-ore-deposit": {
    "objectType": "OreDeposit",
    "primaryKey": "entityId"
  },
  "initiate-extraction-phase": {
    "objectType": "ExtractionPhase",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "ExtractionPhase",
    "primaryKey": "entityId"
  },
  "log-radiation-measurement": {
    "objectType": "RadiationSafetyRecord",
    "primaryKey": "entityId"
  },
  "dispatch-concentrate-batch": {
    "objectType": "ConcentrateBatch",
    "primaryKey": "entityId"
  },
  "file-environmental-stewardship-entry": {
    "objectType": "EnvironmentalStewardshipLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
