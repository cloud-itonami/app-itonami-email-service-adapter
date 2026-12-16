import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeOauthFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizationUrl: {
      displayName: 'AuthorizationUrl';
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
    flowCompletedAt: {
      displayName: 'FlowCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    flowStartedAt: {
      displayName: 'FlowStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    flowSucceeded: {
      displayName: 'FlowSucceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tokenEndpoint: {
      displayName: 'TokenEndpoint';
      multiplicity: false;
      nullable: false;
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
   * Initiates or advances an OAuth authorization flow for connecting an external email provider.
   */
  export interface Params {
    readonly authorizationUrl: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly flowStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly flowSucceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tokenEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or advances an OAuth authorization flow for connecting an external email provider.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeOauthFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeOauthFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or advances an OAuth authorization flow for connecting an external email provider.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorizationUrl
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flowCompletedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [flowStartedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [flowSucceeded]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tokenEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeOauthFlow extends ActionDefinition<authorizeOauthFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeOauthFlow';
    description: 'Initiates or advances an OAuth authorization flow for connecting an external email provider.';
    displayName: 'Authorize OAuth Flow';
    modifiedEntities: {
      OauthConnectionFlow: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeOauthFlow.ParamsDefinition;
    rid: 'ri.action.authorize-oauth-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-oauth-flow';

    signatures: authorizeOauthFlow.Signatures;
  };
  apiName: 'authorizeOauthFlow';
  type: 'action';
  unsanitizedApiName: 'authorize-oauth-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeOauthFlow: authorizeOauthFlow = {
  apiName: 'authorizeOauthFlow',
  type: 'action',
  unsanitizedApiName: 'authorize-oauth-flow',
  osdkMetadata: $osdkMetadata,
};
