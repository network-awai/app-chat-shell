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

export namespace Mention {
  export type PropertyKeys = 'createdAt' | 'mentionedMemberId' | 'mentionId' | 'mentionKind' | 'messageId';

  export interface Links {
    readonly mentionedMember: $SingleLinkAccessor<Member>;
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
     *   display name: 'MentionedMemberId'
     */
    readonly mentionedMemberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MentionId'
     */
    readonly mentionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MentionKind'
     */
    readonly mentionKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessageId'
     */
    readonly messageId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Mention, Mention.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Mention.Props = keyof Mention.Props,
  > = $Osdk.Instance<Mention, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Mention.Props = keyof Mention.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Mention extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Mention';
  primaryKeyApiName: 'mentionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Mention.ObjectSet;
    props: Mention.Props;
    linksType: Mention.Links;
    strictProps: Mention.StrictProps;
    requiredProps: 'mentionId';
    apiName: 'Mention';
    description: 'An @mention in a message: one member, or @all members of the space.';
    displayName: 'Mention';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      mentionedMember: $ObjectMetadata.Link<Member, false>;
      message: $ObjectMetadata.Link<Message, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mentionId';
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
       *   display name: 'MentionedMemberId'
       */
      mentionedMemberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MentionId'
       */
      mentionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MentionKind'
       */
      mentionKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessageId'
       */
      messageId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Mention';
    status: 'ACTIVE';
    titleProperty: 'mentionId';
    type: 'object';
    visibility: undefined;
  };
}

export const Mention = {
  type: 'object',
  apiName: 'Mention',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mentionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Mention',
  },
} satisfies Mention & { internalDoNotUseMetadata: { rid: string } } as Mention;
