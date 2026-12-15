import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchConcentrateBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    netMassKg: {
      displayName: 'NetMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    qaPassed: {
      displayName: 'QaPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    radiationLevelBq: {
      displayName: 'RadiationLevelBq';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    thoriumContentPercent: {
      displayName: 'ThoriumContentPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uraniumContentPercent: {
      displayName: 'UraniumContentPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a quality-assured concentrate batch as dispatched for shipment, recording the dispatch timestamp and batch code.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netMassKg: ActionParam.PrimitiveType<'double'>;

    readonly qaPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly radiationLevelBq?: ActionParam.PrimitiveType<'double'> | null;

    readonly thoriumContentPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uraniumContentPercent: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a quality-assured concentrate batch as dispatched for shipment, recording the dispatch timestamp and batch code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchConcentrateBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchConcentrateBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a quality-assured concentrate batch as dispatched for shipment, recording the dispatch timestamp and batch code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} netMassKg
 * @param {ActionParam.PrimitiveType<"boolean">} [qaPassed]
 * @param {ActionParam.PrimitiveType<"double">} [radiationLevelBq]
 * @param {ActionParam.PrimitiveType<"double">} [thoriumContentPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} uraniumContentPercent
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchConcentrateBatch extends ActionDefinition<dispatchConcentrateBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchConcentrateBatch';
    description: 'Marks a quality-assured concentrate batch as dispatched for shipment, recording the dispatch timestamp and batch code.';
    displayName: 'Dispatch Concentrate Batch';
    modifiedEntities: {
      ConcentrateBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchConcentrateBatch.ParamsDefinition;
    rid: 'ri.action.dispatch-concentrate-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-concentrate-batch';

    signatures: dispatchConcentrateBatch.Signatures;
  };
  apiName: 'dispatchConcentrateBatch';
  type: 'action';
  unsanitizedApiName: 'dispatch-concentrate-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchConcentrateBatch: dispatchConcentrateBatch = {
  apiName: 'dispatchConcentrateBatch',
  type: 'action',
  unsanitizedApiName: 'dispatch-concentrate-batch',
  osdkMetadata: $osdkMetadata,
};
