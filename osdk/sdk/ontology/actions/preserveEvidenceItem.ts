import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace preserveEvidenceItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedTimestamp: {
      displayName: 'CapturedTimestamp';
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
    evidenceType: {
      displayName: 'EvidenceType';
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
    hashDigest: {
      displayName: 'HashDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preservationStatus: {
      displayName: 'PreservationStatus';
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
   * Seals and hashes a digital evidence artifact, linking it to the support case for preservation.
   */
  export interface Params {
    readonly capturedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hashDigest: ActionParam.PrimitiveType<'string'>;

    readonly preservationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals and hashes a digital evidence artifact, linking it to the support case for preservation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: preserveEvidenceItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<preserveEvidenceItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals and hashes a digital evidence artifact, linking it to the support case for preservation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hashDigest
 * @param {ActionParam.PrimitiveType<"string">} [preservationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface preserveEvidenceItem extends ActionDefinition<preserveEvidenceItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'preserveEvidenceItem';
    description: 'Seals and hashes a digital evidence artifact, linking it to the support case for preservation.';
    displayName: 'Preserve Evidence Item';
    modifiedEntities: {
      EvidenceItem: {
        created: true;
        modified: false;
      };
    };
    parameters: preserveEvidenceItem.ParamsDefinition;
    rid: 'ri.action.preserve-evidence-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'preserve-evidence-item';

    signatures: preserveEvidenceItem.Signatures;
  };
  apiName: 'preserveEvidenceItem';
  type: 'action';
  unsanitizedApiName: 'preserve-evidence-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const preserveEvidenceItem: preserveEvidenceItem = {
  apiName: 'preserveEvidenceItem',
  type: 'action',
  unsanitizedApiName: 'preserve-evidence-item',
  osdkMetadata: $osdkMetadata,
};
