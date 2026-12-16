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

export namespace updateSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    externalMembersAllowed: {
      displayName: 'ExternalMembersAllowed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Space>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * yoro.space.update: rename a space, change its description or whether outside people may join.
   */
  export interface Params {
    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly displayName?: ActionParam.PrimitiveType<'string'> | null;

    readonly externalMembersAllowed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Space>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.space.update: rename a space, change its description or whether outside people may join.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.space.update: rename a space, change its description or whether outside people may join.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"string">} [displayName]
 * @param {ActionParam.PrimitiveType<"boolean">} [externalMembersAllowed]
 * @param {ActionParam.ObjectType<Space>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateSpace extends ActionDefinition<updateSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSpace';
    description: 'yoro.space.update: rename a space, change its description or whether outside people may join.';
    displayName: 'Space details';
    modifiedEntities: {
      Space: {
        created: false;
        modified: true;
      };
    };
    parameters: updateSpace.ParamsDefinition;
    rid: 'ri.action.update-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-space';

    signatures: updateSpace.Signatures;
  };
  apiName: 'updateSpace';
  type: 'action';
  unsanitizedApiName: 'update-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSpace: updateSpace = {
  apiName: 'updateSpace',
  type: 'action',
  unsanitizedApiName: 'update-space',
  osdkMetadata: $osdkMetadata,
};
