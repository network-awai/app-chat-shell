import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Member } from '../objects/Member.js';

export namespace deleteMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Member>;
    };
  };

  /**
   * yoro.member.delete: delete the record of a member who left.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Member>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.member.delete: delete the record of a member who left.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.member.delete: delete the record of a member who left.
 * @param {ActionParam.ObjectType<Member>} objectToDeleteParameter
 */
export interface deleteMember extends ActionDefinition<deleteMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteMember';
    description: 'yoro.member.delete: delete the record of a member who left.';
    displayName: 'Forget member';
    modifiedEntities: {};
    parameters: deleteMember.ParamsDefinition;
    rid: 'ri.action.delete-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-member';

    signatures: deleteMember.Signatures;
  };
  apiName: 'deleteMember';
  type: 'action';
  unsanitizedApiName: 'delete-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteMember: deleteMember = {
  apiName: 'deleteMember',
  type: 'action',
  unsanitizedApiName: 'delete-member',
  osdkMetadata: $osdkMetadata,
};
