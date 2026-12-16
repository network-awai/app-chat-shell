import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startThread {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rootMessageId: {
      displayName: 'RootMessageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spaceId: {
      displayName: 'SpaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedByMemberId: {
      displayName: 'StartedByMemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threadId: {
      displayName: 'ThreadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * yoro.thread.start: start a thread from a top-level message of a threaded space.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rootMessageId: ActionParam.PrimitiveType<'string'>;

    readonly spaceId: ActionParam.PrimitiveType<'string'>;

    readonly startedByMemberId: ActionParam.PrimitiveType<'string'>;

    readonly threadId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.thread.start: start a thread from a top-level message of a threaded space.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startThread.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startThread.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.thread.start: start a thread from a top-level message of a threaded space.
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} rootMessageId
 * @param {ActionParam.PrimitiveType<"string">} spaceId
 * @param {ActionParam.PrimitiveType<"string">} startedByMemberId
 * @param {ActionParam.PrimitiveType<"string">} threadId
 */
export interface startThread extends ActionDefinition<startThread.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startThread';
    description: 'yoro.thread.start: start a thread from a top-level message of a threaded space.';
    displayName: 'Reply in thread';
    modifiedEntities: {
      Thread: {
        created: true;
        modified: false;
      };
    };
    parameters: startThread.ParamsDefinition;
    rid: 'ri.action.start-thread';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-thread';

    signatures: startThread.Signatures;
  };
  apiName: 'startThread';
  type: 'action';
  unsanitizedApiName: 'start-thread';
  osdkMetadata: typeof $osdkMetadata;
}

export const startThread: startThread = {
  apiName: 'startThread',
  type: 'action',
  unsanitizedApiName: 'start-thread',
  osdkMetadata: $osdkMetadata,
};
