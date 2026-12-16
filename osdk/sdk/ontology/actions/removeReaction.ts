import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Reaction } from '../objects/Reaction.js';

export namespace removeReaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Reaction>;
    };
  };

  /**
   * yoro.reaction.remove: take a reaction back.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Reaction>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.reaction.remove: take a reaction back.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeReaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeReaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.reaction.remove: take a reaction back.
 * @param {ActionParam.ObjectType<Reaction>} objectToDeleteParameter
 */
export interface removeReaction extends ActionDefinition<removeReaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeReaction';
    description: 'yoro.reaction.remove: take a reaction back.';
    displayName: 'Remove reaction';
    modifiedEntities: {};
    parameters: removeReaction.ParamsDefinition;
    rid: 'ri.action.remove-reaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-reaction';

    signatures: removeReaction.Signatures;
  };
  apiName: 'removeReaction';
  type: 'action';
  unsanitizedApiName: 'remove-reaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeReaction: removeReaction = {
  apiName: 'removeReaction',
  type: 'action',
  unsanitizedApiName: 'remove-reaction',
  osdkMetadata: $osdkMetadata,
};
