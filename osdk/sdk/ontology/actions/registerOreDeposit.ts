import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOreDeposit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depositName: {
      displayName: 'DepositName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    discoveryDate: {
      displayName: 'DiscoveryDate';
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
    extractionActive: {
      displayName: 'ExtractionActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gradePercent: {
      displayName: 'GradePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    oreType: {
      displayName: 'OreType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reservesTonnes: {
      displayName: 'ReservesTonnes';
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
  };

  /**
   * Registers a newly discovered uranium or thorium ore deposit into the ontology with initial reserve estimates and grade data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depositName: ActionParam.PrimitiveType<'string'>;

    readonly discoveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gradePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly oreType: ActionParam.PrimitiveType<'string'>;

    readonly reservesTonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a newly discovered uranium or thorium ore deposit into the ontology with initial reserve estimates and grade data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOreDeposit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOreDeposit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a newly discovered uranium or thorium ore deposit into the ontology with initial reserve estimates and grade data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} depositName
 * @param {ActionParam.PrimitiveType<"timestamp">} [discoveryDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [extractionActive]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [gradePercent]
 * @param {ActionParam.PrimitiveType<"string">} oreType
 * @param {ActionParam.PrimitiveType<"double">} reservesTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOreDeposit extends ActionDefinition<registerOreDeposit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOreDeposit';
    description: 'Registers a newly discovered uranium or thorium ore deposit into the ontology with initial reserve estimates and grade data.';
    displayName: 'Register Ore Deposit';
    modifiedEntities: {
      OreDeposit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOreDeposit.ParamsDefinition;
    rid: 'ri.action.register-ore-deposit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-ore-deposit';

    signatures: registerOreDeposit.Signatures;
  };
  apiName: 'registerOreDeposit';
  type: 'action';
  unsanitizedApiName: 'register-ore-deposit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOreDeposit: registerOreDeposit = {
  apiName: 'registerOreDeposit',
  type: 'action',
  unsanitizedApiName: 'register-ore-deposit',
  osdkMetadata: $osdkMetadata,
};
