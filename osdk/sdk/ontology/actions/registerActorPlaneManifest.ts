import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerActorPlaneManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorPlaneEndpoint: {
      displayName: 'ActorPlaneEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    heartbeatIntervalSeconds: {
      displayName: 'HeartbeatIntervalSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    manifestActive: {
      displayName: 'ManifestActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestDigest: {
      displayName: 'ManifestDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers an actor plane manifest for an email-service adapter component.
   */
  export interface Params {
    readonly actorPlaneEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heartbeatIntervalSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly manifestActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestDigest: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers an actor plane manifest for an email-service adapter component.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerActorPlaneManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerActorPlaneManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers an actor plane manifest for an email-service adapter component.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorPlaneEndpoint
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [heartbeatIntervalSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} [manifestActive]
 * @param {ActionParam.PrimitiveType<"string">} manifestDigest
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerActorPlaneManifest extends ActionDefinition<registerActorPlaneManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorPlaneManifest';
    description: 'Registers an actor plane manifest for an email-service adapter component.';
    displayName: 'Register Actor Plane Manifest';
    modifiedEntities: {
      ActorPlaneManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: registerActorPlaneManifest.ParamsDefinition;
    rid: 'ri.action.register-actor-plane-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-actor-plane-manifest';

    signatures: registerActorPlaneManifest.Signatures;
  };
  apiName: 'registerActorPlaneManifest';
  type: 'action';
  unsanitizedApiName: 'register-actor-plane-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerActorPlaneManifest: registerActorPlaneManifest = {
  apiName: 'registerActorPlaneManifest',
  type: 'action',
  unsanitizedApiName: 'register-actor-plane-manifest',
  osdkMetadata: $osdkMetadata,
};
