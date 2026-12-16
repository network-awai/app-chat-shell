import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    senderMemberId: {
      displayName: 'SenderMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spaceId: {
      displayName: 'SpaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    text: {
      displayName: 'Text';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threadId: {
      displayName: 'ThreadId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * yoro.message.post: a joined member posts in an active space (agents only into spaces without outside members).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly messageId: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly senderMemberId: ActionParam.PrimitiveType<'string'>;

    readonly spaceId: ActionParam.PrimitiveType<'string'>;

    readonly text: ActionParam.PrimitiveType<'string'>;

    readonly threadId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.message.post: a joined member posts in an active space (agents only into spaces without outside members).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.message.post: a joined member posts in an active space (agents only into spaces without outside members).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} messageId
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"string">} senderMemberId
 * @param {ActionParam.PrimitiveType<"string">} spaceId
 * @param {ActionParam.PrimitiveType<"string">} text
 * @param {ActionParam.PrimitiveType<"string">} [threadId]
 */
export interface postMessage extends ActionDefinition<postMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postMessage';
    description: 'yoro.message.post: a joined member posts in an active space (agents only into spaces without outside members).';
    displayName: 'Send';
    modifiedEntities: {
      Message: {
        created: true;
        modified: false;
      };
    };
    parameters: postMessage.ParamsDefinition;
    rid: 'ri.action.post-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-message';

    signatures: postMessage.Signatures;
  };
  apiName: 'postMessage';
  type: 'action';
  unsanitizedApiName: 'post-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const postMessage: postMessage = {
  apiName: 'postMessage',
  type: 'action',
  unsanitizedApiName: 'post-message',
  osdkMetadata: $osdkMetadata,
};
