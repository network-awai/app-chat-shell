import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace editMessage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyText: {
      displayName: 'BodyText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEdited: {
      displayName: 'IsEdited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageId: {
      displayName: 'MessageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageRole: {
      displayName: 'MessageRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    messageState: {
      displayName: 'MessageState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    spaceId: {
      displayName: 'SpaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Modifies the body text of an existing message and marks it as edited.
   */
  export interface Params {
    readonly bodyText: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEdited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageId: ActionParam.PrimitiveType<'string'>;

    readonly messageRole: ActionParam.PrimitiveType<'string'>;

    readonly messageState: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sentAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly spaceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies the body text of an existing message and marks it as edited.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: editMessage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<editMessage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies the body text of an existing message and marks it as edited.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyText
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEdited]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} messageId
 * @param {ActionParam.PrimitiveType<"string">} messageRole
 * @param {ActionParam.PrimitiveType<"string">} messageState
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sentAt]
 * @param {ActionParam.PrimitiveType<"string">} [spaceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface editMessage extends ActionDefinition<editMessage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'editMessage';
    description: 'Modifies the body text of an existing message and marks it as edited.';
    displayName: 'Edit Message';
    modifiedEntities: {
      Message: {
        created: true;
        modified: false;
      };
    };
    parameters: editMessage.ParamsDefinition;
    rid: 'ri.action.edit-message';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'edit-message';

    signatures: editMessage.Signatures;
  };
  apiName: 'editMessage';
  type: 'action';
  unsanitizedApiName: 'edit-message';
  osdkMetadata: typeof $osdkMetadata;
}

export const editMessage: editMessage = {
  apiName: 'editMessage',
  type: 'action',
  unsanitizedApiName: 'edit-message',
  osdkMetadata: $osdkMetadata,
};
