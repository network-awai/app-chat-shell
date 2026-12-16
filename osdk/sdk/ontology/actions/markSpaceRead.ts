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

export namespace markSpaceRead {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    lastReadAt: {
      displayName: 'LastReadAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Member>;
    };
  };

  /**
   * yoro.member.read: move a member's read position forward.
   */
  export interface Params {
    readonly lastReadAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Member>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.member.read: move a member's read position forward.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markSpaceRead.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markSpaceRead.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.member.read: move a member's read position forward.
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReadAt
 * @param {ActionParam.ObjectType<Member>} objectToModifyParameter
 */
export interface markSpaceRead extends ActionDefinition<markSpaceRead.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markSpaceRead';
    description: "yoro.member.read: move a member's read position forward.";
    displayName: 'Mark as read';
    modifiedEntities: {
      Member: {
        created: false;
        modified: true;
      };
    };
    parameters: markSpaceRead.ParamsDefinition;
    rid: 'ri.action.mark-space-read';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-space-read';

    signatures: markSpaceRead.Signatures;
  };
  apiName: 'markSpaceRead';
  type: 'action';
  unsanitizedApiName: 'mark-space-read';
  osdkMetadata: typeof $osdkMetadata;
}

export const markSpaceRead: markSpaceRead = {
  apiName: 'markSpaceRead',
  type: 'action',
  unsanitizedApiName: 'mark-space-read',
  osdkMetadata: $osdkMetadata,
};
