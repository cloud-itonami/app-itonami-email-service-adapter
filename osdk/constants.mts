export const REPO_FULL_NAME = "cloud-itonami/app-itonami-email-service-adapter" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-email-service-adapter-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.emailserviceadapter" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEmailServiceAdapter" as const;
export const ONTOLOGY_DISPLAY_NAME = "Email Service Adapter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Outlook and Gmail mailbox-sync appviews, OAuth connection flows, and actor-plane manifests within the cloud-itonami substrate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/email-service-adapter-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MailboxSyncAppview": "entityId",
  "OauthConnectionFlow": "entityId",
  "ActorPlaneManifest": "entityId",
  "SurfaceAgreement": "entityId",
  "BlueprintDefinition": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-surface-agreement": {
    "objectType": "SurfaceAgreement",
    "primaryKey": "entityId"
  },
  "reconnect-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "authorize-oauth-flow": {
    "objectType": "OauthConnectionFlow",
    "primaryKey": "entityId"
  },
  "trigger-mailbox-sync": {
    "objectType": "MailboxSyncAppview",
    "primaryKey": "entityId"
  },
  "register-blueprint": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
