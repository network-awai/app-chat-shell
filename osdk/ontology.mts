import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-chat-shell under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChatSession = defineObject({
  apiName: "ChatSession",
  displayName: "Chat Session",
  pluralDisplayName: "Chat Sessions",
  description: "A single conversational session between a user and the AI agent, tracked through the chat API route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    modelId: str(),
    startedAt: ts(),
    messageCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChatMessage = defineObject({
  apiName: "ChatMessage",
  displayName: "Chat Message",
  pluralDisplayName: "Chat Messages",
  description: "An individual message (user or agent) within a chat session, routed through the MCP agent gateway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    role: str(),
    content: str(),
    language: str(),
    sentAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaptchaChallenge = defineObject({
  apiName: "CaptchaChallenge",
  displayName: "Captcha Challenge",
  pluralDisplayName: "Captcha Challenges",
  description: "A CAPTCHA verification challenge generated via the WASM-based aiueos captcha module for bot prevention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeType: str(),
    wasmProvenance: str(),
    issuedAt: ts(),
    isSolved: bool(),
    publicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSodaiSubmission = defineObject({
  apiName: "SodaiSubmission",
  displayName: "Sōdai Submission",
  pluralDisplayName: "Sōdai Submissions",
  description: "A sodai (sōdai) form submission record capturing structured data entry through the wizard workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formId: str(),
    submitterDid: str(),
    submittedAt: ts(),
    fieldCount: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentGatewayRoute = defineObject({
  apiName: "AgentGatewayRoute",
  displayName: "Agent Gateway Route",
  pluralDisplayName: "Agent Gateway Routes",
  description: "A routing configuration that maps MCP message requests to downstream agent endpoints via the agent gateway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routerUrl: str(),
    agentUrl: str(),
    isActive: bool(),
    lastHealthCheck: ts(),
    latencyMs: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthIdentity = defineObject({
  apiName: "AuthIdentity",
  displayName: "Auth Identity",
  pluralDisplayName: "Auth Identitys",
  description: "An authenticated identity record managed through the authn service with DID-based verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    authnUrl: str(),
    signedInAt: ts(),
    isSignedIn: bool(),
    locale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionMessages = defineLink({
  apiName: "sessionMessages",
  one: {
    object: objChatSession,
    metadata: {
      apiName: "messages",
      displayName: "messages",
      pluralDisplayName: "messages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChatMessage,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionCaptcha = defineLink({
  apiName: "sessionCaptcha",
  one: {
    object: objChatSession,
    metadata: {
      apiName: "captchaChallenges",
      displayName: "captchaChallenges",
      pluralDisplayName: "captchaChallenges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaptchaChallenge,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentitySessions = defineLink({
  apiName: "identitySessions",
  one: {
    object: objAuthIdentity,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChatSession,
    metadata: {
      apiName: "identity",
      displayName: "identity",
      pluralDisplayName: "identity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentitySubmissions = defineLink({
  apiName: "identitySubmissions",
  one: {
    object: objAuthIdentity,
    metadata: {
      apiName: "submissions",
      displayName: "submissions",
      pluralDisplayName: "submissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSodaiSubmission,
    metadata: {
      apiName: "identity",
      displayName: "identity",
      pluralDisplayName: "identity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteAgentSessions = defineLink({
  apiName: "routeAgentSessions",
  one: {
    object: objAgentGatewayRoute,
    metadata: {
      apiName: "routedSessions",
      displayName: "routedSessions",
      pluralDisplayName: "routedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChatSession,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateChatSession = defineCreateObjectAction({
  objectType: objChatSession,
  apiName: "create-chat-session",
  displayName: "Create Chat Session",
  description: "Initiates a new chat session for an authenticated identity, binding the actor DID and selecting the default model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    modelId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCaptcha = defineCreateObjectAction({
  objectType: objCaptchaChallenge,
  apiName: "verify-captcha",
  displayName: "Verify Captcha",
  description: "Validates a solved captcha challenge against the WASM aiueos module and marks it as resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    challengeType: reqStr(),
    wasmProvenance: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSodaiForm = defineCreateObjectAction({
  objectType: objSodaiSubmission,
  apiName: "submit-sodai-form",
  displayName: "Submit Sōdai Form",
  description: "Records a completed sodai form submission with field normalization and ward assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formId: reqStr(),
    submitterDid: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGatewayRoute = defineCreateObjectAction({
  objectType: objAgentGatewayRoute,
  apiName: "activate-gateway-route",
  displayName: "Activate Gateway Route",
  description: "Enables or disables an agent gateway route and triggers a health check against the MCP router.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routerUrl: reqStr(),
    agentUrl: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignInIdentity = defineCreateObjectAction({
  objectType: objAuthIdentity,
  apiName: "sign-in-identity",
  displayName: "Sign In Identity",
  description: "Authenticates a user identity via the authn service and records the sign-in timestamp and locale preference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    authnUrl: reqStr(),
    signedInAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
