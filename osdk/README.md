<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-email-service-adapter — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-email-service-adapter-v1`
- **Display Name**: Email Service Adapter Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `emailServiceAdapterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `emailServiceAdapterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintDefinition` (PK: `entityId`) — A registered blueprint artifact describing an email-service adapter component, its ISIC classification, and domain scope.
- `OauthConnectionFlow` (PK: `entityId`) — Tracks an OAuth authorization flow for connecting an external email provider (Gmail or Outlook) to the adapter.
- `MailboxSyncAppview` (PK: `entityId`) — A deployed appview component responsible for synchronizing a mailbox or calendar from an external email provider.
- `SurfaceAgreement` (PK: `entityId`) — A governance artifact recording the agreed HTTP surface contract for an email-service adapter component.
- `MigrationRecord` (PK: `entityId`) — Tracks the migration state of an email-service adapter component extracted from the etzhayyim/root substrate.
- `ActorPlaneManifest` (PK: `entityId`) — A manifest describing how an email-service adapter component registers with the actor plane for governance and orchestration.
