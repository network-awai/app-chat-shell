import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Member } from './Member.js';
import type { Message } from './Message.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace Space {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isArchived'
    | 'modelId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'spaceId'
    | 'spaceState'
    | 'spaceType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly members: Member.ObjectSet;
    readonly messages: Message.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsArchived'
     */
    readonly isArchived: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelId'
     */
    readonly modelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpaceId'
     */
    readonly spaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SpaceState'
     */
    readonly spaceState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpaceType'
     */
    readonly spaceType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Space, Space.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Space.Props = keyof Space.Props,
  > = $Osdk.Instance<Space, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Space.Props = keyof Space.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Space extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Space';
  primaryKeyApiName: 'spaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Space.ObjectSet;
    props: Space.Props;
    linksType: Space.Links;
    strictProps: Space.StrictProps;
    requiredProps: 'spaceId';
    apiName: 'Space';
    description: 'A chat space that can be a regular space, group chat, direct message, or agent-chat conversation.';
    displayName: 'Space';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      members: $ObjectMetadata.Link<Member, true>;
      messages: $ObjectMetadata.Link<Message, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'spaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsArchived'
       */
      isArchived: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelId'
       */
      modelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceId'
       */
      spaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceState'
       */
      spaceState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceType'
       */
      spaceType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Space';
    status: 'ACTIVE';
    titleProperty: 'spaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const Space = {
  type: 'object',
  apiName: 'Space',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'spaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Space',
  },
} satisfies Space & { internalDoNotUseMetadata: { rid: string } } as Space;
