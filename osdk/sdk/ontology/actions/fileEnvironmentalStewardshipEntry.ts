import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileEnvironmentalStewardshipEntry {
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
    impactLevel: {
      displayName: 'ImpactLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logCategory: {
      displayName: 'LogCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    remediationDeadline: {
      displayName: 'RemediationDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    remediationRequired: {
      displayName: 'RemediationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Files an environmental monitoring entry with impact assessment and triggers remediation workflow if required.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactLevel: ActionParam.PrimitiveType<'string'>;

    readonly logCategory: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly remediationDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly remediationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files an environmental monitoring entry with impact assessment and triggers remediation workflow if required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileEnvironmentalStewardshipEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileEnvironmentalStewardshipEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files an environmental monitoring entry with impact assessment and triggers remediation workflow if required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} impactLevel
 * @param {ActionParam.PrimitiveType<"string">} logCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [remediationDeadline]
 * @param {ActionParam.PrimitiveType<"boolean">} remediationRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileEnvironmentalStewardshipEntry extends ActionDefinition<fileEnvironmentalStewardshipEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileEnvironmentalStewardshipEntry';
    description: 'Files an environmental monitoring entry with impact assessment and triggers remediation workflow if required.';
    displayName: 'File Environmental Stewardship Entry';
    modifiedEntities: {
      EnvironmentalStewardshipLog: {
        created: true;
        modified: false;
      };
    };
    parameters: fileEnvironmentalStewardshipEntry.ParamsDefinition;
    rid: 'ri.action.file-environmental-stewardship-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-environmental-stewardship-entry';

    signatures: fileEnvironmentalStewardshipEntry.Signatures;
  };
  apiName: 'fileEnvironmentalStewardshipEntry';
  type: 'action';
  unsanitizedApiName: 'file-environmental-stewardship-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileEnvironmentalStewardshipEntry: fileEnvironmentalStewardshipEntry = {
  apiName: 'fileEnvironmentalStewardshipEntry',
  type: 'action',
  unsanitizedApiName: 'file-environmental-stewardship-entry',
  osdkMetadata: $osdkMetadata,
};
