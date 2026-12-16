import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addMention {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    mentionedMemberId: {
      displayName: 'MentionedMemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mentionId: {
      displayName: 'MentionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mentionKind: {
      displayName: 'MentionKind';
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
  };

  /**
   * yoro.mention.add: record an @mention of a member, or @all, in a message.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly mentionedMemberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly mentionId: ActionParam.PrimitiveType<'string'>;

    readonly mentionKind: ActionParam.PrimitiveType<'string'>;

    readonly messageId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.mention.add: record an @mention of a member, or @all, in a message.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addMention.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addMention.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.mention.add: record an @mention of a member, or @all, in a message.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [mentionedMemberId]
 * @param {ActionParam.PrimitiveType<"string">} mentionId
 * @param {ActionParam.PrimitiveType<"string">} mentionKind
 * @param {ActionParam.PrimitiveType<"string">} messageId
 */
export interface addMention extends ActionDefinition<addMention.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addMention';
    description: 'yoro.mention.add: record an @mention of a member, or @all, in a message.';
    displayName: '@mention';
    modifiedEntities: {
      Mention: {
        created: true;
        modified: false;
      };
    };
    parameters: addMention.ParamsDefinition;
    rid: 'ri.action.add-mention';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-mention';

    signatures: addMention.Signatures;
  };
  apiName: 'addMention';
  type: 'action';
  unsanitizedApiName: 'add-mention';
  osdkMetadata: typeof $osdkMetadata;
}

export const addMention: addMention = {
  apiName: 'addMention',
  type: 'action',
  unsanitizedApiName: 'add-mention',
  osdkMetadata: $osdkMetadata,
};
