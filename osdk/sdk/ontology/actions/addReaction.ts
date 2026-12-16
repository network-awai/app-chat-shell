import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addReaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    emoji: {
      displayName: 'Emoji';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reactionId: {
      displayName: 'ReactionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * yoro.reaction.add: a joined member reacts with an emoji (once per emoji).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly emoji: ActionParam.PrimitiveType<'string'>;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly messageId: ActionParam.PrimitiveType<'string'>;

    readonly reactionId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.reaction.add: a joined member reacts with an emoji (once per emoji).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addReaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addReaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.reaction.add: a joined member reacts with an emoji (once per emoji).
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} emoji
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} messageId
 * @param {ActionParam.PrimitiveType<"string">} reactionId
 */
export interface addReaction extends ActionDefinition<addReaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addReaction';
    description: 'yoro.reaction.add: a joined member reacts with an emoji (once per emoji).';
    displayName: 'React';
    modifiedEntities: {
      Reaction: {
        created: true;
        modified: false;
      };
    };
    parameters: addReaction.ParamsDefinition;
    rid: 'ri.action.add-reaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-reaction';

    signatures: addReaction.Signatures;
  };
  apiName: 'addReaction';
  type: 'action';
  unsanitizedApiName: 'add-reaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const addReaction: addReaction = {
  apiName: 'addReaction',
  type: 'action',
  unsanitizedApiName: 'add-reaction',
  osdkMetadata: $osdkMetadata,
};
