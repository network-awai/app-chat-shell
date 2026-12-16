<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-chat-shell — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-chat-shell-v1`
- **Display Name**: Etzhayyim Chat Shell Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `etzhayyimChatShellToRepositoryAnchor` -> `gov.RepositoryAnchor`, `etzhayyimChatShellToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AuthIdentity` (PK: `entityId`) — A verified identity record representing a user or agent authenticated via the etzhayyim authn service.
- `AgentGatewayRoute` (PK: `entityId`) — A routing configuration that maps agent identities to MCP gateway endpoints for chat and tool invocation.
- `ChatSession` (PK: `entityId`) — A conversational session between a user identity and an AI agent, tracking lifecycle and model configuration.
- `ChatMessage` (PK: `entityId`) — An individual message within a chat session, authored by either the user or the agent.
- `CaptchaChallenge` (PK: `entityId`) — A CAPTCHA verification challenge issued by the aiueos chat-captcha WASM module for admission control.
- `SodaiSubmission` (PK: `entityId`) — A structured form submission (Sodai) captured through the chat shell wizard, with field-level validation and LLM-assisted normalization.
