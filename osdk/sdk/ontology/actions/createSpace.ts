import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSpace {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentModelId: {
      displayName: 'AgentModelId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdByHandle: {
      displayName: 'CreatedByHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
      nullable: false;
      type: 'boolean';
    };
    spaceId: {
      displayName: 'SpaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spaceType: {
      displayName: 'SpaceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threaded: {
      displayName: 'Threaded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * yoro.space.create: create a space, group chat, direct message or agent chat.
   */
  export interface Params {
    readonly agentModelId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdByHandle: ActionParam.PrimitiveType<'string'>;

    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly displayName?: ActionParam.PrimitiveType<'string'> | null;

    readonly externalMembersAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly spaceId: ActionParam.PrimitiveType<'string'>;

    readonly spaceType: ActionParam.PrimitiveType<'string'>;

    readonly threaded: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.space.create: create a space, group chat, direct message or agent chat.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSpace.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSpace.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.space.create: create a space, group chat, direct message or agent chat.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agentModelId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} createdByHandle
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"string">} [displayName]
 * @param {ActionParam.PrimitiveType<"boolean">} externalMembersAllowed
 * @param {ActionParam.PrimitiveType<"string">} spaceId
 * @param {ActionParam.PrimitiveType<"string">} spaceType
 * @param {ActionParam.PrimitiveType<"boolean">} threaded
 */
export interface createSpace extends ActionDefinition<createSpace.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSpace';
    description: 'yoro.space.create: create a space, group chat, direct message or agent chat.';
    displayName: 'New space / chat';
    modifiedEntities: {
      Space: {
        created: true;
        modified: false;
      };
    };
    parameters: createSpace.ParamsDefinition;
    rid: 'ri.action.create-space';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-space';

    signatures: createSpace.Signatures;
  };
  apiName: 'createSpace';
  type: 'action';
  unsanitizedApiName: 'create-space';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSpace: createSpace = {
  apiName: 'createSpace',
  type: 'action',
  unsanitizedApiName: 'create-space',
  osdkMetadata: $osdkMetadata,
};
