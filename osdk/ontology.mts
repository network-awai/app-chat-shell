import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAuthIdentity = defineObject({
  apiName: "AuthIdentity",
  displayName: "Authentication Identity",
  pluralDisplayName: "Authentication Identitys",
  description: "A verified identity record representing a user or agent authenticated via the etzhayyim authn service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    displayName: str(),
    authnUrl: str(),
    sessionActive: bool(),
    lastAuthTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentGatewayRoute = defineObject({
  apiName: "AgentGatewayRoute",
  displayName: "Agent Gateway Route",
  pluralDisplayName: "Agent Gateway Routes",
  description: "A routing configuration that maps agent identities to MCP gateway endpoints for chat and tool invocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    agentUrl: str(),
    mcpRouterUrl: str(),
    activationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChatSession = defineObject({
  apiName: "ChatSession",
  displayName: "Chat Session",
  pluralDisplayName: "Chat Sessions",
  description: "A conversational session between a user identity and an AI agent, tracking lifecycle and model configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTitle: str(),
    modelId: str(),
    messageCount: int(),
    isActive: bool(),
    createdTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChatMessage = defineObject({
  apiName: "ChatMessage",
  displayName: "Chat Message",
  pluralDisplayName: "Chat Messages",
  description: "An individual message within a chat session, authored by either the user or the agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    content: str(),
    role: str(),
    tokenCount: int(),
    sentTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaptchaChallenge = defineObject({
  apiName: "CaptchaChallenge",
  displayName: "CAPTCHA Challenge",
  pluralDisplayName: "CAPTCHA Challenges",
  description: "A CAPTCHA verification challenge issued by the aiueos chat-captcha WASM module for admission control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeType: str(),
    difficulty: dbl(),
    isVerified: bool(),
    issuedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSodaiSubmission = defineObject({
  apiName: "SodaiSubmission",
  displayName: "Sodai Submission",
  pluralDisplayName: "Sodai Submissions",
  description: "A structured form submission (Sodai) captured through the chat shell wizard, with field-level validation and LLM-assisted normalization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formId: str(),
    fieldCount: int(),
    normalized: bool(),
    submittedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkIdentityRoutes = defineLink({
  apiName: "identityRoutes",
  one: {
    object: objAuthIdentity,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentGatewayRoute,
    metadata: {
      apiName: "identity",
      displayName: "identity",
      pluralDisplayName: "identity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionCaptchaChallenges = defineLink({
  apiName: "sessionCaptchaChallenges",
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

export const linkIdentitySodaiSubmissions = defineLink({
  apiName: "identitySodaiSubmissions",
  one: {
    object: objAuthIdentity,
    metadata: {
      apiName: "sodaiSubmissions",
      displayName: "sodaiSubmissions",
      pluralDisplayName: "sodaiSubmissions",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "etzhayyimChatShellToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimChatShellGovernedRecords",
      displayName: "etzhayyimChatShellGovernedRecords",
      pluralDisplayName: "etzhayyimChatShellGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthIdentity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "etzhayyimChatShellToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "etzhayyimChatShellDomainItems",
      displayName: "etzhayyimChatShellDomainItems",
      pluralDisplayName: "etzhayyimChatShellDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSignInIdentity = defineCreateObjectAction({
  objectType: objAuthIdentity,
  apiName: "sign-in-identity",
  displayName: "Sign In Identity",
  description: "Authenticate a user or agent via the etzhayyim authn service and create or update an identity record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    displayName: reqStr(),
    authnUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateChatSession = defineCreateObjectAction({
  objectType: objChatSession,
  apiName: "create-chat-session",
  displayName: "Create Chat Session",
  description: "Initialize a new chat session bound to an authenticated identity with a specified model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTitle: reqStr(),
    modelId: reqStr(),
    messageCount: reqInt(),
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
  displayName: "Verify CAPTCHA",
  description: "Validate a CAPTCHA challenge response against the aiueos WASM verifier and mark it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    challengeType: reqStr(),
    difficulty: reqDbl(),
    isVerified: reqBool(),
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
  displayName: "Submit Sodai Form",
  description: "Record a completed Sodai form submission with field normalization and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formId: reqStr(),
    fieldCount: reqInt(),
    normalized: reqBool(),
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
  description: "Enable an agent gateway route for egress-allowed MCP message routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeName: reqStr(),
    agentUrl: reqStr(),
    mcpRouterUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
