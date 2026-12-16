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

export namespace archiveSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archivedAt: {
      displayName: 'ArchivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Space>;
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
   * yoro.space.archive: archive a space (read-only) or bring it back.
   */
  export interface Params {
    readonly archivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<Space>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.space.archive: archive a space (read-only) or bring it back.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.space.archive: archive a space (read-only) or bring it back.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [archivedAt]
 * @param {ActionParam.ObjectType<Space>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface archiveSpace extends ActionDefinition<archiveSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveSpace';
    description: 'yoro.space.archive: archive a space (read-only) or bring it back.';
    displayName: 'Archive / unarchive';
    modifiedEntities: {
      Space: {
        created: false;
        modified: true;
      };
    };
    parameters: archiveSpace.ParamsDefinition;
    rid: 'ri.action.archive-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-space';

    signatures: archiveSpace.Signatures;
  };
  apiName: 'archiveSpace';
  type: 'action';
  unsanitizedApiName: 'archive-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveSpace: archiveSpace = {
  apiName: 'archiveSpace',
  type: 'action',
  unsanitizedApiName: 'archive-space',
  osdkMetadata: $osdkMetadata,
};
