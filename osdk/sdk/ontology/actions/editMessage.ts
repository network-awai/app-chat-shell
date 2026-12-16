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

export namespace editMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Message>;
    };
    text: {
      displayName: 'Text';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * yoro.message.edit: the sender edits the text.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Message>;

    readonly text: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.message.edit: the sender edits the text.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: editMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<editMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.message.edit: the sender edits the text.
 * @param {ActionParam.ObjectType<Message>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} text
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface editMessage extends ActionDefinition<editMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'editMessage';
    description: 'yoro.message.edit: the sender edits the text.';
    displayName: 'Edit';
    modifiedEntities: {
      Message: {
        created: false;
        modified: true;
      };
    };
    parameters: editMessage.ParamsDefinition;
    rid: 'ri.action.edit-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'edit-message';

    signatures: editMessage.Signatures;
  };
  apiName: 'editMessage';
  type: 'action';
  unsanitizedApiName: 'edit-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const editMessage: editMessage = {
  apiName: 'editMessage',
  type: 'action',
  unsanitizedApiName: 'edit-message',
  osdkMetadata: $osdkMetadata,
};
