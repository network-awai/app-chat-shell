import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Space } from '../objects/Space.js';

export namespace deleteSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Space>;
    };
  };

  /**
   * yoro.space.delete: delete an archived space with no members, threads or messages left.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Space>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.space.delete: delete an archived space with no members, threads or messages left.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.space.delete: delete an archived space with no members, threads or messages left.
 * @param {ActionParam.ObjectType<Space>} objectToDeleteParameter
 */
export interface deleteSpace extends ActionDefinition<deleteSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteSpace';
    description: 'yoro.space.delete: delete an archived space with no members, threads or messages left.';
    displayName: 'Delete space';
    modifiedEntities: {};
    parameters: deleteSpace.ParamsDefinition;
    rid: 'ri.action.delete-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-space';

    signatures: deleteSpace.Signatures;
  };
  apiName: 'deleteSpace';
  type: 'action';
  unsanitizedApiName: 'delete-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteSpace: deleteSpace = {
  apiName: 'deleteSpace',
  type: 'action',
  unsanitizedApiName: 'delete-space',
  osdkMetadata: $osdkMetadata,
};
