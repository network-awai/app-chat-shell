import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCaptcha {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    challengeType: {
      displayName: 'ChallengeType';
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
    isSolved: {
      displayName: 'IsSolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    publicationId: {
      displayName: 'PublicationId';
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
    wasmProvenance: {
      displayName: 'WasmProvenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Validates a solved captcha challenge against the WASM aiueos module and marks it as resolved.
   */
  export interface Params {
    readonly challengeType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly publicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmProvenance: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates a solved captcha challenge against the WASM aiueos module and marks it as resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCaptcha.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCaptcha.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates a solved captcha challenge against the WASM aiueos module and marks it as resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} challengeType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [publicationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmProvenance
 */
export interface verifyCaptcha extends ActionDefinition<verifyCaptcha.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCaptcha';
    description: 'Validates a solved captcha challenge against the WASM aiueos module and marks it as resolved.';
    displayName: 'Verify Captcha';
    modifiedEntities: {
      CaptchaChallenge: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCaptcha.ParamsDefinition;
    rid: 'ri.action.verify-captcha';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-captcha';

    signatures: verifyCaptcha.Signatures;
  };
  apiName: 'verifyCaptcha';
  type: 'action';
  unsanitizedApiName: 'verify-captcha';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCaptcha: verifyCaptcha = {
  apiName: 'verifyCaptcha',
  type: 'action',
  unsanitizedApiName: 'verify-captcha',
  osdkMetadata: $osdkMetadata,
};
