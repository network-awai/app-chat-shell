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

export namespace leaveSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Member>;
    };
    state: {
      displayName: 'State';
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
   * yoro.member.leave: a member leaves (or is removed from) a space.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Member>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.member.leave: a member leaves (or is removed from) a space.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: leaveSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<leaveSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.member.leave: a member leaves (or is removed from) a space.
 * @param {ActionParam.ObjectType<Member>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface leaveSpace extends ActionDefinition<leaveSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'leaveSpace';
    description: 'yoro.member.leave: a member leaves (or is removed from) a space.';
    displayName: 'Leave / remove';
    modifiedEntities: {
      Member: {
        created: false;
        modified: true;
      };
    };
    parameters: leaveSpace.ParamsDefinition;
    rid: 'ri.action.leave-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'leave-space';

    signatures: leaveSpace.Signatures;
  };
  apiName: 'leaveSpace';
  type: 'action';
  unsanitizedApiName: 'leave-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const leaveSpace: leaveSpace = {
  apiName: 'leaveSpace',
  type: 'action',
  unsanitizedApiName: 'leave-space',
  osdkMetadata: $osdkMetadata,
};
