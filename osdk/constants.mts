export const REPO_FULL_NAME = "network-awai/app-chat-shell" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-chat-shell-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.etzhayyimchatshell" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppChatShell" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Chat Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a multilingual AI chat shell with agent gateway routing, captcha verification, and sodai (sōdai) submission workflows built on Cloudflare Workers and SvelteKit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/etzhayyim-chat-shell-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChatSession": "entityId",
  "ChatMessage": "entityId",
  "CaptchaChallenge": "entityId",
  "SodaiSubmission": "entityId",
  "AgentGatewayRoute": "entityId",
  "AuthIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-chat-session": {
    "objectType": "ChatSession",
    "primaryKey": "entityId"
  },
  "verify-captcha": {
    "objectType": "CaptchaChallenge",
    "primaryKey": "entityId"
  },
  "submit-sodai-form": {
    "objectType": "SodaiSubmission",
    "primaryKey": "entityId"
  },
  "activate-gateway-route": {
    "objectType": "AgentGatewayRoute",
    "primaryKey": "entityId"
  },
  "sign-in-identity": {
    "objectType": "AuthIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
