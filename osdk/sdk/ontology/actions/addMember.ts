import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agentHandle: {
      displayName: 'AgentHandle';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    audience: {
      displayName: 'Audience';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentExpiresAt: {
      displayName: 'ConsentExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    consentRecordDigest: {
      displayName: 'ConsentRecordDigest';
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
    invitedByHandle: {
      displayName: 'InvitedByHandle';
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
    memberKind: {
      displayName: 'MemberKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerConfirmed: {
      displayName: 'OwnerConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    personId: {
      displayName: 'PersonId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    role: {
      displayName: 'Role';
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
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * yoro.member.add: invite a Person (renrakusaki) or add an agent. Inviting outside the owned org is external transmission and passes the KOTOBA-164 consent gate.
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly agentHandle?: ActionParam.PrimitiveType<'string'> | null;

    readonly audience: ActionParam.PrimitiveType<'string'>;

    readonly consentExpiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly consentRecordDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly invitedByHandle: ActionParam.PrimitiveType<'string'>;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly memberKind: ActionParam.PrimitiveType<'string'>;

    readonly ownerConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly personId?: ActionParam.PrimitiveType<'string'> | null;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly spaceId: ActionParam.PrimitiveType<'string'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * yoro.member.add: invite a Person (renrakusaki) or add an agent. Inviting outside the owned org is external transmission and passes the KOTOBA-164 consent gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * yoro.member.add: invite a Person (renrakusaki) or add an agent. Inviting outside the owned org is external transmission and passes the KOTOBA-164 consent gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"string">} [agentHandle]
 * @param {ActionParam.PrimitiveType<"string">} audience
 * @param {ActionParam.PrimitiveType<"timestamp">} [consentExpiresAt]
 * @param {ActionParam.PrimitiveType<"string">} [consentRecordDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} invitedByHandle
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} memberKind
 * @param {ActionParam.PrimitiveType<"boolean">} ownerConfirmed
 * @param {ActionParam.PrimitiveType<"string">} [personId]
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"string">} spaceId
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface addMember extends ActionDefinition<addMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addMember';
    description: 'yoro.member.add: invite a Person (renrakusaki) or add an agent. Inviting outside the owned org is external transmission and passes the KOTOBA-164 consent gate.';
    displayName: 'Add people / agent';
    modifiedEntities: {
      Member: {
        created: true;
        modified: false;
      };
    };
    parameters: addMember.ParamsDefinition;
    rid: 'ri.action.add-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-member';

    signatures: addMember.Signatures;
  };
  apiName: 'addMember';
  type: 'action';
  unsanitizedApiName: 'add-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const addMember: addMember = {
  apiName: 'addMember',
  type: 'action',
  unsanitizedApiName: 'add-member',
  osdkMetadata: $osdkMetadata,
};
