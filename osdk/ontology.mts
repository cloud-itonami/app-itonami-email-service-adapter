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

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A registered blueprint artifact describing an email-service adapter component, its ISIC classification, and domain scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    registrationActive: bool(),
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

export const objOauthConnectionFlow = defineObject({
  apiName: "OauthConnectionFlow",
  displayName: "OAuth Connection Flow",
  pluralDisplayName: "OAuth Connection Flows",
  description: "Tracks an OAuth authorization flow for connecting an external email provider (Gmail or Outlook) to the adapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    authorizationUrl: str(),
    tokenEndpoint: str(),
    flowStartedAt: ts(),
    flowCompletedAt: ts(),
    flowSucceeded: bool(),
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

export const objMailboxSyncAppview = defineObject({
  apiName: "MailboxSyncAppview",
  displayName: "Mailbox Sync Appview",
  pluralDisplayName: "Mailbox Sync Appviews",
  description: "A deployed appview component responsible for synchronizing a mailbox or calendar from an external email provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appviewId: str(),
    providerName: str(),
    syncEndpoint: str(),
    lastSyncAt: ts(),
    syncIntervalSeconds: int(),
    syncEnabled: bool(),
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

export const objSurfaceAgreement = defineObject({
  apiName: "SurfaceAgreement",
  displayName: "Surface Agreement",
  pluralDisplayName: "Surface Agreements",
  description: "A governance artifact recording the agreed HTTP surface contract for an email-service adapter component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agreementId: str(),
    surfaceDigest: str(),
    agreedAt: ts(),
    verifiedAt: ts(),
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

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Tracks the migration state of an email-service adapter component extracted from the etzhayyim/root substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceSubstrate: str(),
    targetSubstrate: str(),
    commitHash: str(),
    extractedAt: ts(),
    reconnected: bool(),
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

export const objActorPlaneManifest = defineObject({
  apiName: "ActorPlaneManifest",
  displayName: "Actor Plane Manifest",
  pluralDisplayName: "Actor Plane Manifests",
  description: "A manifest describing how an email-service adapter component registers with the actor plane for governance and orchestration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    manifestDigest: str(),
    actorPlaneEndpoint: str(),
    registeredAt: ts(),
    heartbeatIntervalSeconds: int(),
    manifestActive: bool(),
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

export const linkBlueprintDefinesAppview = defineLink({
  apiName: "blueprintDefinesAppview",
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
      apiName: "definingBlueprint",
      displayName: "definingBlueprint",
      pluralDisplayName: "definingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewRequiresOauthFlow = defineLink({
  apiName: "appviewRequiresOauthFlow",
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
      apiName: "requiringAppview",
      displayName: "requiringAppview",
      pluralDisplayName: "requiringAppview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceAgreementGovernsAppview = defineLink({
  apiName: "surfaceAgreementGovernsAppview",
  one: {
    object: objSurfaceAgreement,
    metadata: {
      apiName: "governedAppviews",
      displayName: "governedAppviews",
      pluralDisplayName: "governedAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "governingAgreement",
      displayName: "governingAgreement",
      pluralDisplayName: "governingAgreement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordTracksBlueprint = defineLink({
  apiName: "migrationRecordTracksBlueprint",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "trackedBlueprints",
      displayName: "trackedBlueprints",
      pluralDisplayName: "trackedBlueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "trackingRecord",
      displayName: "trackingRecord",
      pluralDisplayName: "trackingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorPlaneManifestRegistersAppview = defineLink({
  apiName: "actorPlaneManifestRegistersAppview",
  one: {
    object: objActorPlaneManifest,
    metadata: {
      apiName: "registeredAppviews",
      displayName: "registeredAppviews",
      pluralDisplayName: "registeredAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxSyncAppview,
    metadata: {
      apiName: "registeringManifest",
      displayName: "registeringManifest",
      pluralDisplayName: "registeringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "emailServiceAdapterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "emailServiceAdapterGovernedRecords",
      displayName: "emailServiceAdapterGovernedRecords",
      pluralDisplayName: "emailServiceAdapterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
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
  apiName: "emailServiceAdapterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "emailServiceAdapterDomainItems",
      displayName: "emailServiceAdapterDomainItems",
      pluralDisplayName: "emailServiceAdapterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBlueprint = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "register-blueprint",
  displayName: "Register Blueprint",
  description: "Registers a new email-service adapter blueprint with ISIC classification and domain scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  description: "Initiates or advances an OAuth authorization flow for connecting an external email provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    authorizationUrl: reqStr(),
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
  description: "Triggers a mailbox or calendar synchronization run for the specified appview.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appviewId: reqStr(),
    providerName: reqStr(),
    syncEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySurfaceAgreement = defineCreateObjectAction({
  objectType: objSurfaceAgreement,
  apiName: "verify-surface-agreement",
  displayName: "Verify Surface Agreement",
  description: "Re-verifies the surface agreement digest and updates the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agreementId: reqStr(),
    surfaceDigest: reqStr(),
    agreedAt: reqTs(),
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
  description: "Marks a migration record as reconnected to the target substrate and updates status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceSubstrate: reqStr(),
    targetSubstrate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorPlaneManifest = defineCreateObjectAction({
  objectType: objActorPlaneManifest,
  apiName: "register-actor-plane-manifest",
  displayName: "Register Actor Plane Manifest",
  description: "Registers an actor plane manifest for an email-service adapter component.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestId: reqStr(),
    manifestDigest: reqStr(),
    actorPlaneEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
