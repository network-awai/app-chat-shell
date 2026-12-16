import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Member } from './Member.js';
import type { Thread } from './Thread.js';
import type { Message } from './Message.js';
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
    | 'agentModelId'
    | 'archivedAt'
    | 'createdAt'
    | 'createdByHandle'
    | 'description'
    | 'displayName'
    | 'externalMembersAllowed'
    | 'spaceId'
    | 'spaceType'
    | 'state'
    | 'threaded'
    | 'updatedAt';

  export interface Links {
    readonly members: Member.ObjectSet;
    readonly messages: Message.ObjectSet;
    readonly threads: Thread.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgentModelId'
     */
    readonly agentModelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArchivedAt'
     */
    readonly archivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedByHandle'
     */
    readonly createdByHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExternalMembersAllowed'
     */
    readonly externalMembersAllowed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpaceId'
     */
    readonly spaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SpaceType'
     */
    readonly spaceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Threaded'
     */
    readonly threaded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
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
    description: 'A conversation: a named space, a group chat, a direct message, or an agent chat (formerly ChatSession).';
    displayName: 'Space';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      members: $ObjectMetadata.Link<Member, true>;
      messages: $ObjectMetadata.Link<Message, true>;
      threads: $ObjectMetadata.Link<Thread, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'spaceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgentModelId'
       */
      agentModelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArchivedAt'
       */
      archivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedByHandle'
       */
      createdByHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExternalMembersAllowed'
       */
      externalMembersAllowed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceId'
       */
      spaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceType'
       */
      spaceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Threaded'
       */
      threaded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Space';
    status: 'ACTIVE';
    titleProperty: 'displayName';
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
