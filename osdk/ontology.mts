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
  description: "Common governed interface for cloud-itonami/app-itonami-email-service-adapter under ADR-2608130100 and ADR-0093.",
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

export const objMailboxSyncAppview = defineObject({
  apiName: "MailboxSyncAppview",
  displayName: "Mailbox Sync Appview",
  pluralDisplayName: "Mailbox Sync Appviews",
  description: "A deployed Svelte appview component that synchronizes a mailbox or calendar from an external email provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    componentPath: str(),
    isDeployed: bool(),
    lastSyncTimestamp: ts(),
    syncIntervalSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOauthConnectionFlow = defineObject({
  apiName: "OauthConnectionFlow",
  displayName: "OAuth Connection Flow",
  pluralDisplayName: "OAuth Connection Flows",
  description: "An OAuth 2.0 authorization flow used to establish a trusted connection between the adapter and an external email provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    authorizationEndpoint: str(),
    tokenEndpoint: str(),
    isAuthorized: bool(),
    authorizedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorPlaneManifest = defineObject({
  apiName: "ActorPlaneManifest",
  displayName: "Actor Plane Manifest",
  pluralDisplayName: "Actor Plane Manifests",
  description: "A kotodama.jsonld manifest that describes an appview component to the actor plane for discovery and invocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestPath: str(),
    declaredEntryPoint: str(),
    isSurfaceAgreementValid: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceAgreement = defineObject({
  apiName: "SurfaceAgreement",
  displayName: "Surface Agreement",
  pluralDisplayName: "Surface Agreements",
  description: "A kotoba S-form contract that governs the HTTP surface between the deployed entry point, manifest, facade, and browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agreementScriptPath: str(),
    isConsistent: bool(),
    discrepancyCount: int(),
    lastCheckedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "The EDN blueprint that classifies and registers this repository within the cloud-itonami substrate catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record extracted from migration.edn tracking the state and reconnection status of this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommitHash: str(),
    extractedAt: ts(),
    isReconnected: bool(),
    migrationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppviewProvidesManifest = defineLink({
  apiName: "appviewProvidesManifest",
  one: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorPlaneManifest,
    metadata: {
      apiName: "appview",
      displayName: "appview",
      pluralDisplayName: "appview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestGovernsSurface = defineLink({
  apiName: "manifestGovernsSurface",
  one: {
    object: objActorPlaneManifest,
    metadata: {
      apiName: "surfaceAgreements",
      displayName: "surfaceAgreements",
      pluralDisplayName: "surfaceAgreements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurfaceAgreement,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewRequiresOauth = defineLink({
  apiName: "appviewRequiresOauth",
  one: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "oauthFlows",
      displayName: "oauthFlows",
      pluralDisplayName: "oauthFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOauthConnectionFlow,
    metadata: {
      apiName: "appview",
      displayName: "appview",
      pluralDisplayName: "appview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintClassifiesRepository = defineLink({
  apiName: "blueprintClassifiesRepository",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "appviews",
      displayName: "appviews",
      pluralDisplayName: "appviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "blueprint",
      displayName: "blueprint",
      pluralDisplayName: "blueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTracksAppview = defineLink({
  apiName: "migrationTracksAppview",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "appviews",
      displayName: "appviews",
      pluralDisplayName: "appviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "migration",
      displayName: "migration",
      pluralDisplayName: "migration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifySurfaceAgreement = defineCreateObjectAction({
  objectType: objSurfaceAgreement,
  apiName: "verify-surface-agreement",
  displayName: "Verify Surface Agreement",
  description: "Runs the kotoba verify-surface-agreement script to check consistency across all surface definitions and updates the isConsistent flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agreementScriptPath: reqStr(),
    isConsistent: reqBool(),
    discrepancyCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconnectMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "reconnect-migration",
  displayName: "Reconnect Migration",
  description: "Marks a migration record as reconnected and updates the isReconnected flag and migrationStatus.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommitHash: reqStr(),
    extractedAt: reqTs(),
    isReconnected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeOauthFlow = defineCreateObjectAction({
  objectType: objOauthConnectionFlow,
  apiName: "authorize-oauth-flow",
  displayName: "Authorize OAuth Flow",
  description: "Initiates and completes the OAuth 2.0 authorization for an email provider connection, setting isAuthorized and authorizedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    authorizationEndpoint: reqStr(),
    tokenEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerMailboxSync = defineCreateObjectAction({
  objectType: objMailboxSyncAppview,
  apiName: "trigger-mailbox-sync",
  displayName: "Trigger Mailbox Sync",
  description: "Manually triggers a mailbox or calendar synchronization cycle and updates the lastSyncTimestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    componentPath: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Registers or updates the blueprint definition in the cloud-itonami substrate catalog with ISIC Rev.5 classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
