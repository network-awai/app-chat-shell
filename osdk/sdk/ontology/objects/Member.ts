import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Space } from './Space.js';
import type { Message } from './Message.js';
import type { Reaction } from './Reaction.js';
import type { Mention } from './Mention.js';
import type { Person } from './Person.js';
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

export namespace Member {
  export type PropertyKeys =
    | 'actorKind'
    | 'agentHandle'
    | 'audience'
    | 'consentExpiresAt'
    | 'consentRecordDigest'
    | 'consentScope'
    | 'createdAt'
    | 'invitedByHandle'
    | 'lastReadAt'
    | 'memberId'
    | 'memberKind'
    | 'notificationLevel'
    | 'ownerConfirmed'
    | 'personId'
    | 'role'
    | 'spaceId'
    | 'state'
    | 'updatedAt';

  export interface Links {
    readonly mentions: Mention.ObjectSet;
    readonly person: $SingleLinkAccessor<Person>;
    readonly reactions: Reaction.ObjectSet;
    readonly sentMessages: Message.ObjectSet;
    readonly space: $SingleLinkAccessor<Space>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorKind'
     */
    readonly actorKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AgentHandle'
     */
    readonly agentHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Audience'
     */
    readonly audience: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentExpiresAt'
     */
    readonly consentExpiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentRecordDigest'
     */
    readonly consentRecordDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentScope'
     */
    readonly consentScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvitedByHandle'
     */
    readonly invitedByHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReadAt'
     */
    readonly lastReadAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MemberKind'
     */
    readonly memberKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NotificationLevel'
     */
    readonly notificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerConfirmed'
     */
    readonly ownerConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonId'
     */
    readonly personId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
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
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Member, Member.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Member.Props = keyof Member.Props,
  > = $Osdk.Instance<Member, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Member.Props = keyof Member.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Member extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Member';
  primaryKeyApiName: 'memberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Member.ObjectSet;
    props: Member.Props;
    linksType: Member.Links;
    strictProps: Member.StrictProps;
    requiredProps: 'memberId';
    apiName: 'Member';
    description: 'A person (renrakusaki Person) or an agent in a space, with role, read position and notification level.';
    displayName: 'Member';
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
      person: $ObjectMetadata.Link<Person, false>;
      reactions: $ObjectMetadata.Link<Reaction, true>;
      sentMessages: $ObjectMetadata.Link<Message, true>;
      space: $ObjectMetadata.Link<Space, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'memberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorKind'
       */
      actorKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AgentHandle'
       */
      agentHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Audience'
       */
      audience: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentExpiresAt'
       */
      consentExpiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentRecordDigest'
       */
      consentRecordDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentScope'
       */
      consentScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvitedByHandle'
       */
      invitedByHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReadAt'
       */
      lastReadAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberKind'
       */
      memberKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NotificationLevel'
       */
      notificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerConfirmed'
       */
      ownerConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonId'
       */
      personId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Member';
    status: 'ACTIVE';
    titleProperty: 'memberId';
    type: 'object';
    visibility: undefined;
  };
}

export const Member = {
  type: 'object',
  apiName: 'Member',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'memberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Member',
  },
} satisfies Member & { internalDoNotUseMetadata: { rid: string } } as Member;
