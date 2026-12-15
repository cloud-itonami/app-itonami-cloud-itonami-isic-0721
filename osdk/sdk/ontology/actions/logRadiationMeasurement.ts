import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRadiationMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    doseLimitMicroSievert: {
      displayName: 'DoseLimitMicroSievert';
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
    exceeded: {
      displayName: 'Exceeded';
      multiplicity: false;
      nullable: true;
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
    measuredDoseMicroSievert: {
      displayName: 'MeasuredDoseMicroSievert';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recordType: {
      displayName: 'RecordType';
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
   * Records a radiation dose measurement against regulatory limits and flags any exceedances for immediate review.
   */
  export interface Params {
    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doseLimitMicroSievert: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredDoseMicroSievert: ActionParam.PrimitiveType<'double'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a radiation dose measurement against regulatory limits and flags any exceedances for immediate review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRadiationMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRadiationMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a radiation dose measurement against regulatory limits and flags any exceedances for immediate review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} doseLimitMicroSievert
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [exceeded]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredDoseMicroSievert
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRadiationMeasurement extends ActionDefinition<logRadiationMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRadiationMeasurement';
    description: 'Records a radiation dose measurement against regulatory limits and flags any exceedances for immediate review.';
    displayName: 'Log Radiation Measurement';
    modifiedEntities: {
      RadiationSafetyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logRadiationMeasurement.ParamsDefinition;
    rid: 'ri.action.log-radiation-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-radiation-measurement';

    signatures: logRadiationMeasurement.Signatures;
  };
  apiName: 'logRadiationMeasurement';
  type: 'action';
  unsanitizedApiName: 'log-radiation-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRadiationMeasurement: logRadiationMeasurement = {
  apiName: 'logRadiationMeasurement',
  type: 'action',
  unsanitizedApiName: 'log-radiation-measurement',
  osdkMetadata: $osdkMetadata,
};
