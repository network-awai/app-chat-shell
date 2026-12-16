import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Space } from './Space.js';
import type { Thread } from './Thread.js';
import type { Member } from './Member.js';
import type { Reaction } from './Reaction.js';
import type { Mention } from './Mention.js';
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

export namespace Message {
  export type PropertyKeys =
    | 'createdAt'
    | 'messageId'
    | 'revokedAt'
    | 'role'
    | 'senderMemberId'
    | 'spaceId'
    | 'state'
    | 'text'
    | 'threadId'
    | 'updatedAt';

  export interface Links {
    readonly mentions: Mention.ObjectSet;
    readonly reactions: Reaction.ObjectSet;
    readonly sender: $SingleLinkAccessor<Member>;
    readonly space: $SingleLinkAccessor<Space>;
    readonly thread: $SingleLinkAccessor<Thread>;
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
     *   display name: 'MessageId'
     */
    readonly messageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SenderMemberId'
     */
    readonly senderMemberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpaceId'
     */
    readonly spaceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Text'
     */
    readonly text: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThreadId'
     */
    readonly threadId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Message, Message.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Message.Props = keyof Message.Props,
  > = $Osdk.Instance<Message, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Message.Props = keyof Message.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Message extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Message';
  primaryKeyApiName: 'messageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Message.ObjectSet;
    props: Message.Props;
    linksType: Message.Links;
    strictProps: Message.StrictProps;
    requiredProps: 'messageId';
    apiName: 'Message';
    description: 'A message in a space (optionally in a thread). Agent turns of an agent chat (formerly ChatMessage) have role `agent`.';
    displayName: 'Message';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      mentions: $ObjectMetadata.Link<Mention, true>;
      reactions: $ObjectMetadata.Link<Reaction, true>;
      sender: $ObjectMetadata.Link<Member, false>;
      space: $ObjectMetadata.Link<Space, false>;
      thread: $ObjectMetadata.Link<Thread, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'messageId';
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
       *   display name: 'MessageId'
       */
      messageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SenderMemberId'
       */
      senderMemberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpaceId'
       */
      spaceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Text'
       */
      text: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThreadId'
       */
      threadId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Message';
    status: 'ACTIVE';
    titleProperty: 'messageId';
    type: 'object';
    visibility: undefined;
  };
}

export const Message = {
  type: 'object',
  apiName: 'Message',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'messageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Message',
  },
} satisfies Message & { internalDoNotUseMetadata: { rid: string } } as Message;
