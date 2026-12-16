import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Message } from './Message.js';
import type { Member } from './Member.js';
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

export namespace Reaction {
  export type PropertyKeys = 'createdAt' | 'emoji' | 'memberId' | 'messageId' | 'reactionId';

  export interface Links {
    readonly member: $SingleLinkAccessor<Member>;
    readonly message: $SingleLinkAccessor<Message>;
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
     *   display name: 'Emoji'
     */
    readonly emoji: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessageId'
     */
    readonly messageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReactionId'
     */
    readonly reactionId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Reaction, Reaction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Reaction.Props = keyof Reaction.Props,
  > = $Osdk.Instance<Reaction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Reaction.Props = keyof Reaction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Reaction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Reaction';
  primaryKeyApiName: 'reactionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Reaction.ObjectSet;
    props: Reaction.Props;
    linksType: Reaction.Links;
    strictProps: Reaction.StrictProps;
    requiredProps: 'reactionId';
    apiName: 'Reaction';
    description: 'One emoji reaction by one member on one message.';
    displayName: 'Reaction';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      member: $ObjectMetadata.Link<Member, false>;
      message: $ObjectMetadata.Link<Message, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reactionId';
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
       *   display name: 'Emoji'
       */
      emoji: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessageId'
       */
      messageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReactionId'
       */
      reactionId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.Reaction';
    status: 'ACTIVE';
    titleProperty: 'emoji';
    type: 'object';
    visibility: undefined;
  };
}

export const Reaction = {
  type: 'object',
  apiName: 'Reaction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reactionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Reaction',
  },
} satisfies Reaction & { internalDoNotUseMetadata: { rid: string } } as Reaction;
