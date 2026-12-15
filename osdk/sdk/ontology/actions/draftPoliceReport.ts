import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftPoliceReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftTimestamp: {
      displayName: 'DraftTimestamp';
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
    evidenceCount: {
      displayName: 'EvidenceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSubmitted: {
      displayName: 'IsSubmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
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
   * Compiles evidence and intake data into a member-authored law-enforcement report draft.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSubmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles evidence and intake data into a member-authored law-enforcement report draft.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftPoliceReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftPoliceReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles evidence and intake data into a member-authored law-enforcement report draft.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} draftTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} evidenceCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubmitted]
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftPoliceReport extends ActionDefinition<draftPoliceReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftPoliceReport';
    description: 'Compiles evidence and intake data into a member-authored law-enforcement report draft.';
    displayName: 'Draft Police Report';
    modifiedEntities: {
      PoliceReportDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: draftPoliceReport.ParamsDefinition;
    rid: 'ri.action.draft-police-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-police-report';

    signatures: draftPoliceReport.Signatures;
  };
  apiName: 'draftPoliceReport';
  type: 'action';
  unsanitizedApiName: 'draft-police-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftPoliceReport: draftPoliceReport = {
  apiName: 'draftPoliceReport',
  type: 'action',
  unsanitizedApiName: 'draft-police-report',
  osdkMetadata: $osdkMetadata,
};
