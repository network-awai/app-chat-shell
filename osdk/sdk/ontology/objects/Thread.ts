import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Space } from './Space.js';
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

export namespace Thread {
  export type PropertyKeys = 'createdAt' | 'rootMessageId' | 'spaceId' | 'startedByMemberId' | 'threadId';

  export interface Links {
    readonly messages: Message.ObjectSet;
    readonly space: $SingleLinkAccessor<Space>;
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
     *   display name: 'RootMessageId'
     */
    readonly rootMessageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpaceId'
     */
    readonly spaceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedByMemberId'
     */
    readonly startedByMemberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThreadId'
     */
    readonly threadId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Thread, Thread.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Thread.Props = keyof Thread.Props,
  > = $Osdk.Instance<Thread, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Thread.Props = keyof Thread.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Thread extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Thread';
  primaryKeyApiName: 'threadId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Thread.ObjectSet;
    props: Thread.Props;
    linksType: Thread.Links;
    strictProps: Thread.StrictProps;
    requiredProps: 'threadId';
    apiName: 'Thread';
    description: 'A reply thread in a threaded space, started from one message.';
    displayName: 'Thread';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      messages: $ObjectMetadata.Link<Message, true>;
      space: $ObjectMetadata.Link<Space, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'threadId';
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
       *   display name: 'RootMessageId'
       */
      rootMessageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceId'
       */
      spaceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedByMemberId'
       */
      startedByMemberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThreadId'
       */
      threadId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.Thread';
    status: 'ACTIVE';
    titleProperty: 'threadId';
    type: 'object';
    visibility: undefined;
  };
}

export const Thread = {
  type: 'object',
  apiName: 'Thread',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'threadId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Thread',
  },
} satisfies Thread & { internalDoNotUseMetadata: { rid: string } } as Thread;
