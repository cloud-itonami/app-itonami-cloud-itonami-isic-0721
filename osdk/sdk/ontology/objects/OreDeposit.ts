import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineSite } from './MineSite.js';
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

export namespace OreDeposit {
  export type PropertyKeys =
    | 'createdAt'
    | 'depositName'
    | 'discoveryDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'extractionActive'
    | 'governanceStatus'
    | 'gradePercent'
    | 'oreType'
    | 'reservesTonnes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly extractionPhases: ExtractionPhase.ObjectSet;
    readonly site: $SingleLinkAccessor<MineSite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepositName'
     */
    readonly depositName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiscoveryDate'
     */
    readonly discoveryDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExtractionActive'
     */
    readonly extractionActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradePercent'
     */
    readonly gradePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OreType'
     */
    readonly oreType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReservesTonnes'
     */
    readonly reservesTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OreDeposit, OreDeposit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OreDeposit.Props = keyof OreDeposit.Props,
  > = $Osdk.Instance<OreDeposit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OreDeposit.Props = keyof OreDeposit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OreDeposit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OreDeposit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OreDeposit.ObjectSet;
    props: OreDeposit.Props;
    linksType: OreDeposit.Links;
    strictProps: OreDeposit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'OreDeposit';
    description: 'A geological deposit of uranium- or thorium-bearing ore at a mine site, tracked through exploration, delineation, and extraction phases.';
    displayName: 'Ore Deposit';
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
      extractionPhases: $ObjectMetadata.Link<ExtractionPhase, true>;
      site: $ObjectMetadata.Link<MineSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepositName'
       */
      depositName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiscoveryDate'
       */
      discoveryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExtractionActive'
       */
      extractionActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradePercent'
       */
      gradePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OreType'
       */
      oreType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReservesTonnes'
       */
      reservesTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OreDeposit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const OreDeposit = {
  type: 'object',
  apiName: 'OreDeposit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OreDeposit',
  },
} satisfies OreDeposit & { internalDoNotUseMetadata: { rid: string } } as OreDeposit;
