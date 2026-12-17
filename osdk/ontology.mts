import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objOreDeposit = defineObject({
  apiName: "OreDeposit",
  displayName: "Ore Deposit",
  pluralDisplayName: "Ore Deposits",
  description: "A geological deposit of uranium- or thorium-bearing ore at a mine site, tracked through exploration, delineation, and extraction phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depositName: str(),
    oreType: str(),
    reservesTonnes: dbl(),
    gradePercent: dbl(),
    discoveryDate: ts(),
    extractionActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMineSite = defineObject({
  apiName: "MineSite",
  displayName: "Mine Site",
  pluralDisplayName: "Mine Sites",
  description: "A physical mine site where uranium or thorium ore is extracted, with associated permits, radiation-safety zones, and environmental controls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    permitExpiry: ts(),
    radiationZoneActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtractionPhase = defineObject({
  apiName: "ExtractionPhase",
  displayName: "Extraction Phase",
  pluralDisplayName: "Extraction Phases",
  description: "A discrete phase in the mining operation lifecycle (intake, advise, govern, decide, commit/hold) as modeled by the UraniumOpsAdvisor–UraniumThoriumMiningGovernor StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    humanApprovalRequired: bool(),
    governorDecision: str(),
    sequenceOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConcentrateBatch = defineObject({
  apiName: "ConcentrateBatch",
  displayName: "Concentrate Batch",
  pluralDisplayName: "Concentrate Batchs",
  description: "A batch of processed uranium or thorium concentrate ready for shipment, tracked from production through quality assurance to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    netMassKg: dbl(),
    uraniumContentPercent: dbl(),
    thoriumContentPercent: dbl(),
    radiationLevelBq: dbl(),
    qaPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRadiationSafetyRecord = defineObject({
  apiName: "RadiationSafetyRecord",
  displayName: "Radiation Safety Record",
  pluralDisplayName: "Radiation Safety Records",
  description: "A regulatory record documenting radiation monitoring, exposure limits, and safety compliance at a mine site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    measuredDoseMicroSievert: dbl(),
    doseLimitMicroSievert: dbl(),
    exceeded: bool(),
    recordedAt: ts(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnvironmentalStewardshipLog = defineObject({
  apiName: "EnvironmentalStewardshipLog",
  displayName: "Environmental Stewardship Log",
  pluralDisplayName: "Environmental Stewardship Logs",
  description: "An environmental monitoring and stewardship log entry tracking ecological impact, remediation, and regulatory commitments at mine sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logCategory: str(),
    impactLevel: str(),
    remediationRequired: bool(),
    remediationDeadline: ts(),
    loggedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteContainsDeposit = defineLink({
  apiName: "siteContainsDeposit",
  one: {
    object: objMineSite,
    metadata: {
      apiName: "deposits",
      displayName: "deposits",
      pluralDisplayName: "deposits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreDeposit,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepositHasExtractionPhase = defineLink({
  apiName: "depositHasExtractionPhase",
  one: {
    object: objOreDeposit,
    metadata: {
      apiName: "extractionPhases",
      displayName: "extractionPhases",
      pluralDisplayName: "extractionPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionPhase,
    metadata: {
      apiName: "deposit",
      displayName: "deposit",
      pluralDisplayName: "deposit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractionPhaseYieldsBatch = defineLink({
  apiName: "extractionPhaseYieldsBatch",
  one: {
    object: objExtractionPhase,
    metadata: {
      apiName: "concentrateBatches",
      displayName: "concentrateBatches",
      pluralDisplayName: "concentrateBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConcentrateBatch,
    metadata: {
      apiName: "extractionPhase",
      displayName: "extractionPhase",
      pluralDisplayName: "extractionPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasSafetyRecord = defineLink({
  apiName: "siteHasSafetyRecord",
  one: {
    object: objMineSite,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRadiationSafetyRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasStewardshipLog = defineLink({
  apiName: "siteHasStewardshipLog",
  one: {
    object: objMineSite,
    metadata: {
      apiName: "stewardshipLogs",
      displayName: "stewardshipLogs",
      pluralDisplayName: "stewardshipLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalStewardshipLog,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOreDeposit = defineCreateObjectAction({
  objectType: objOreDeposit,
  apiName: "register-ore-deposit",
  displayName: "Register Ore Deposit",
  description: "Registers a newly discovered uranium or thorium ore deposit into the ontology with initial reserve estimates and grade data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depositName: reqStr(),
    oreType: reqStr(),
    reservesTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateExtractionPhase = defineCreateObjectAction({
  objectType: objExtractionPhase,
  apiName: "initiate-extraction-phase",
  displayName: "Initiate Extraction Phase",
  description: "Creates a new extraction phase record and advances the StateGraph pipeline from intake through the current phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objExtractionPhase,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records human-approval of a governor decision at the interrupt point in the intake→advise→govern→decide→commit/hold pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRadiationMeasurement = defineCreateObjectAction({
  objectType: objRadiationSafetyRecord,
  apiName: "log-radiation-measurement",
  displayName: "Log Radiation Measurement",
  description: "Records a radiation dose measurement against regulatory limits and flags any exceedances for immediate review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    measuredDoseMicroSievert: reqDbl(),
    doseLimitMicroSievert: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchConcentrateBatch = defineCreateObjectAction({
  objectType: objConcentrateBatch,
  apiName: "dispatch-concentrate-batch",
  displayName: "Dispatch Concentrate Batch",
  description: "Marks a quality-assured concentrate batch as dispatched for shipment, recording the dispatch timestamp and batch code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    netMassKg: reqDbl(),
    uraniumContentPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileEnvironmentalStewardshipEntry = defineCreateObjectAction({
  objectType: objEnvironmentalStewardshipLog,
  apiName: "file-environmental-stewardship-entry",
  displayName: "File Environmental Stewardship Entry",
  description: "Files an environmental monitoring entry with impact assessment and triggers remediation workflow if required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logCategory: reqStr(),
    impactLevel: reqStr(),
    remediationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
