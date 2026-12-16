export const REPO_FULL_NAME = "network-awai/app-yoro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-yoro-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.etzhayyimchatshell" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppYoro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yoro Chat Ontology" as const;
export const ONTOLOGY_SUMMARY = "User ontology for Yoro (spaces, members, threads, messages, reactions and mentions; agent chats merged in), measured against Google Chat." as const;
export const SDK_PACKAGE_NAME = "@itonami/app-yoro-osdk/1" as const;
export const REPO_META_NAMESPACE = "network.awai.etzhayyimchatshell.repo-meta" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;
export const MD_DOCS_INDEXED = 3 as const;

/** Infrastructure types moved out of the user ontology into osdk/repo-meta/ontology.mts. */
export const REPO_META_OBJECT_TYPES = ["AuthIdentity", "AgentGatewayRoute", "CaptchaChallenge", "SodaiSubmission"] as const;

/** Former types merged into the Google Chat model. */
export const MERGED_TYPES = { ChatSession: "Space (spaceType=agent-chat, agentModelId)", ChatMessage: "Message (role=user|agent)" } as const;

/** Cross-app object types this ontology links to by reference (never copied). */
export const CROSS_APP_REFERENCES = [
  { objectType: "Person", primaryKey: "personId", repo: "network-awai/app-renrakusaki", via: "Member.personId", linkType: "yoro-member-person" },
] as const;

export const COMPANION_HEADERS = {
  user: {
    name: "network.awai.etzhayyimchatshell.ontology",
    prefix: "app-yoro",
    authority: "network-awai/app-yoro",
    iriBase: "https://awai.network/ns/app-yoro#",
    asOf: "2026-12-16",
    note: "Chat data only (Google Chat parity).",
  },
  meta: {
    name: "network.awai.etzhayyimchatshell.repo-meta",
    prefix: "app-yoro-meta",
    authority: "network-awai/app-yoro",
    iriBase: "https://awai.network/ns/app-yoro/repo-meta#",
    asOf: "2026-12-16",
    note: "Infrastructure records (authn, gateway routing, CAPTCHA, Sodai), kept out of the user ontology.",
  },
} as const;
