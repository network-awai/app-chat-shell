import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signInIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDid: {
      displayName: 'ActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authnUrl: {
      displayName: 'AuthnUrl';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSignedIn: {
      displayName: 'IsSignedIn';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    locale: {
      displayName: 'Locale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signedInAt: {
      displayName: 'SignedInAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Authenticates a user identity via the authn service and records the sign-in timestamp and locale preference.
   */
  export interface Params {
    readonly actorDid: ActionParam.PrimitiveType<'string'>;

    readonly authnUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSignedIn?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly locale?: ActionParam.PrimitiveType<'string'> | null;

    readonly signedInAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authenticates a user identity via the authn service and records the sign-in timestamp and locale preference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signInIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signInIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authenticates a user identity via the authn service and records the sign-in timestamp and locale preference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDid
 * @param {ActionParam.PrimitiveType<"string">} authnUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSignedIn]
 * @param {ActionParam.PrimitiveType<"string">} [locale]
 * @param {ActionParam.PrimitiveType<"timestamp">} signedInAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signInIdentity extends ActionDefinition<signInIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signInIdentity';
    description: 'Authenticates a user identity via the authn service and records the sign-in timestamp and locale preference.';
    displayName: 'Sign In Identity';
    modifiedEntities: {
      AuthIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: signInIdentity.ParamsDefinition;
    rid: 'ri.action.sign-in-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-in-identity';

    signatures: signInIdentity.Signatures;
  };
  apiName: 'signInIdentity';
  type: 'action';
  unsanitizedApiName: 'sign-in-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const signInIdentity: signInIdentity = {
  apiName: 'signInIdentity',
  type: 'action',
  unsanitizedApiName: 'sign-in-identity',
  osdkMetadata: $osdkMetadata,
};
