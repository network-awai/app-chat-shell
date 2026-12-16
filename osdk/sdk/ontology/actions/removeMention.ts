import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Mention } from '../objects/Mention.js';

export namespace removeMention {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Mention>;
    };
  };

  /**
   * yoro.mention.remove: drop a mention (when the text is edited).
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Mention>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.mention.remove: drop a mention (when the text is edited).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeMention.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeMention.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.mention.remove: drop a mention (when the text is edited).
 * @param {ActionParam.ObjectType<Mention>} objectToDeleteParameter
 */
export interface removeMention extends ActionDefinition<removeMention.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeMention';
    description: 'yoro.mention.remove: drop a mention (when the text is edited).';
    displayName: 'Remove mention';
    modifiedEntities: {};
    parameters: removeMention.ParamsDefinition;
    rid: 'ri.action.remove-mention';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-mention';

    signatures: removeMention.Signatures;
  };
  apiName: 'removeMention';
  type: 'action';
  unsanitizedApiName: 'remove-mention';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeMention: removeMention = {
  apiName: 'removeMention',
  type: 'action',
  unsanitizedApiName: 'remove-mention',
  osdkMetadata: $osdkMetadata,
};
