import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Message } from '../objects/Message.js';

export namespace revokeMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Message>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * yoro.message.revoke: the sender unsends a message for everyone; the text is cleared and this cannot be undone.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Message>;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.message.revoke: the sender unsends a message for everyone; the text is cleared and this cannot be undone.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.message.revoke: the sender unsends a message for everyone; the text is cleared and this cannot be undone.
 * @param {ActionParam.ObjectType<Message>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface revokeMessage extends ActionDefinition<revokeMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeMessage';
    description: 'yoro.message.revoke: the sender unsends a message for everyone; the text is cleared and this cannot be undone.';
    displayName: 'Unsend';
    modifiedEntities: {
      Message: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeMessage.ParamsDefinition;
    rid: 'ri.action.revoke-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-message';

    signatures: revokeMessage.Signatures;
  };
  apiName: 'revokeMessage';
  type: 'action';
  unsanitizedApiName: 'revoke-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeMessage: revokeMessage = {
  apiName: 'revokeMessage',
  type: 'action',
  unsanitizedApiName: 'revoke-message',
  osdkMetadata: $osdkMetadata,
};
