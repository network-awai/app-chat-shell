import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGatewayRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentUrl: {
      displayName: 'AgentUrl';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHealthCheck: {
      displayName: 'LastHealthCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    routerUrl: {
      displayName: 'RouterUrl';
      multiplicity: false;
      nullable: false;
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
   * Enables or disables an agent gateway route and triggers a health check against the MCP router.
   */
  export interface Params {
    readonly agentUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHealthCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly latencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly routerUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables an agent gateway route and triggers a health check against the MCP router.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGatewayRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGatewayRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables an agent gateway route and triggers a health check against the MCP router.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheck]
 * @param {ActionParam.PrimitiveType<"double">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} routerUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGatewayRoute extends ActionDefinition<activateGatewayRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGatewayRoute';
    description: 'Enables or disables an agent gateway route and triggers a health check against the MCP router.';
    displayName: 'Activate Gateway Route';
    modifiedEntities: {
      AgentGatewayRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGatewayRoute.ParamsDefinition;
    rid: 'ri.action.activate-gateway-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-gateway-route';

    signatures: activateGatewayRoute.Signatures;
  };
  apiName: 'activateGatewayRoute';
  type: 'action';
  unsanitizedApiName: 'activate-gateway-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGatewayRoute: activateGatewayRoute = {
  apiName: 'activateGatewayRoute',
  type: 'action',
  unsanitizedApiName: 'activate-gateway-route',
  osdkMetadata: $osdkMetadata,
};
