import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openSupportCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseStatus: {
      displayName: 'CaseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    closedTimestamp: {
      displayName: 'ClosedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    openedTimestamp: {
      displayName: 'OpenedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates a new support case from a victim intake record, initializing the case lifecycle.
   */
  export interface Params {
    readonly caseStatus: ActionParam.PrimitiveType<'string'>;

    readonly closedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new support case from a victim intake record, initializing the case lifecycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openSupportCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openSupportCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new support case from a victim intake record, initializing the case lifecycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} closedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} openedTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openSupportCase extends ActionDefinition<openSupportCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openSupportCase';
    description: 'Creates a new support case from a victim intake record, initializing the case lifecycle.';
    displayName: 'Open Support Case';
    modifiedEntities: {
      SupportCase: {
        created: true;
        modified: false;
      };
    };
    parameters: openSupportCase.ParamsDefinition;
    rid: 'ri.action.open-support-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-support-case';

    signatures: openSupportCase.Signatures;
  };
  apiName: 'openSupportCase';
  type: 'action';
  unsanitizedApiName: 'open-support-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const openSupportCase: openSupportCase = {
  apiName: 'openSupportCase',
  type: 'action',
  unsanitizedApiName: 'open-support-case',
  osdkMetadata: $osdkMetadata,
};
