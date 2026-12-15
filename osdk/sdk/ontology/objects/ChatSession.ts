import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChatMessage } from './ChatMessage.js';
import type { CaptchaChallenge } from './CaptchaChallenge.js';
import type { AuthIdentity } from './AuthIdentity.js';
import type { AgentGatewayRoute } from './AgentGatewayRoute.js';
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

export namespace ChatSession {
  export type PropertyKeys =
    | 'actorDid'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'messageCount'
    | 'modelId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly captchaChallenges: CaptchaChallenge.ObjectSet;
    readonly identity: $SingleLinkAccessor<AuthIdentity>;
    readonly messages: ChatMessage.ObjectSet;
    readonly route: $SingleLinkAccessor<AgentGatewayRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorDid'
     */
    readonly actorDid: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MessageCount'
     */
    readonly messageCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelId'
     */
    readonly modelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChatSession, ChatSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChatSession.Props = keyof ChatSession.Props,
  > = $Osdk.Instance<ChatSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChatSession.Props = keyof ChatSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChatSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChatSession';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChatSession.ObjectSet;
    props: ChatSession.Props;
    linksType: ChatSession.Links;
    strictProps: ChatSession.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ChatSession';
    description: 'A single conversational session between a user and the AI agent, tracked through the chat API route.';
    displayName: 'Chat Session';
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
      captchaChallenges: $ObjectMetadata.Link<CaptchaChallenge, true>;
      identity: $ObjectMetadata.Link<AuthIdentity, false>;
      messages: $ObjectMetadata.Link<ChatMessage, true>;
      route: $ObjectMetadata.Link<AgentGatewayRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorDid'
       */
      actorDid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MessageCount'
       */
      messageCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelId'
       */
      modelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ChatSession';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChatSession = {
  type: 'object',
  apiName: 'ChatSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChatSession',
  },
} satisfies ChatSession & { internalDoNotUseMetadata: { rid: string } } as ChatSession;
