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

export namespace updateMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    notificationLevel: {
      displayName: 'NotificationLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Member>;
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: true;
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
   * yoro.member.update: accept an invite, change role or notification level.
   */
  export interface Params {
    readonly notificationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Member>;

    readonly role?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.member.update: accept an invite, change role or notification level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.member.update: accept an invite, change role or notification level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [notificationLevel]
 * @param {ActionParam.ObjectType<Member>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [role]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateMember extends ActionDefinition<updateMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMember';
    description: 'yoro.member.update: accept an invite, change role or notification level.';
    displayName: 'Member settings';
    modifiedEntities: {
      Member: {
        created: false;
        modified: true;
      };
    };
    parameters: updateMember.ParamsDefinition;
    rid: 'ri.action.update-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-member';

    signatures: updateMember.Signatures;
  };
  apiName: 'updateMember';
  type: 'action';
  unsanitizedApiName: 'update-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMember: updateMember = {
  apiName: 'updateMember',
  type: 'action',
  unsanitizedApiName: 'update-member',
  osdkMetadata: $osdkMetadata,
};
