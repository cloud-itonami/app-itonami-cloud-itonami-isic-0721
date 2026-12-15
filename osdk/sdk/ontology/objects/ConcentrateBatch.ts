import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ExtractionPhase } from './ExtractionPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ConcentrateBatch {
  export type PropertyKeys =
    | 'batchCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'netMassKg'
    | 'qaPassed'
    | 'radiationLevelBq'
    | 'thoriumContentPercent'
    | 'updatedAt'
    | 'uraniumContentPercent'
    | 'validationDigest';

  export interface Links {
    readonly extractionPhase: $SingleLinkAccessor<ExtractionPhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetMassKg'
     */
    readonly netMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QaPassed'
     */
    readonly qaPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RadiationLevelBq'
     */
    readonly radiationLevelBq: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThoriumContentPercent'
     */
    readonly thoriumContentPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UraniumContentPercent'
     */
    readonly uraniumContentPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConcentrateBatch, ConcentrateBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConcentrateBatch.Props = keyof ConcentrateBatch.Props,
  > = $Osdk.Instance<ConcentrateBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConcentrateBatch.Props = keyof ConcentrateBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConcentrateBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConcentrateBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConcentrateBatch.ObjectSet;
    props: ConcentrateBatch.Props;
    linksType: ConcentrateBatch.Links;
    strictProps: ConcentrateBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ConcentrateBatch';
    description: 'A batch of processed uranium or thorium concentrate ready for shipment, tracked from production through quality assurance to dispatch.';
    displayName: 'Concentrate Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      extractionPhase: $ObjectMetadata.Link<ExtractionPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetMassKg'
       */
      netMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QaPassed'
       */
      qaPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RadiationLevelBq'
       */
      radiationLevelBq: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThoriumContentPercent'
       */
      thoriumContentPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UraniumContentPercent'
       */
      uraniumContentPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ConcentrateBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConcentrateBatch = {
  type: 'object',
  apiName: 'ConcentrateBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConcentrateBatch',
  },
} satisfies ConcentrateBatch & { internalDoNotUseMetadata: { rid: string } } as ConcentrateBatch;
