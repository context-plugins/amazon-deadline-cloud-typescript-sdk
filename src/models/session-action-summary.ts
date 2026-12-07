import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionActionDefinitionSummarySchema,
  type SessionActionDefinitionSummary,
} from "./session-action-definition-summary.js";
import {
  statusAwsDeadlineCloudOperationsApiSchema,
  type StatusAwsDeadlineCloudOperationsApi,
} from "./status-aws-deadline-cloud-operations-api.js";
import {
  taskRunManifestPropertiesResponseSchema,
  type TaskRunManifestPropertiesResponse,
} from "./task-run-manifest-properties-response.js";

export type SessionActionSummary = {
  /** The session action ID. */
  sessionActionId: string;
  /** The status of the session action. */
  status: StatusAwsDeadlineCloudOperationsApi;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The Linux timestamp of the last date and time that the session action was updated. */
  workerUpdatedAt?: Date;
  /** The completion percentage for the session action. */
  progressPercent?: number;
  /** The list of manifest properties that describe file attachments for the task run. */
  manifests?: TaskRunManifestPropertiesResponse[];
  /** Exactly one member is set. */
  definition: SessionActionDefinitionSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionActionSummarySchema: Schema<SessionActionSummary> = s.object<SessionActionSummary>(
  {
    sessionActionId: s.string(),
    status: statusAwsDeadlineCloudOperationsApiSchema,
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    workerUpdatedAt: s.optional(s.dateTime()),
    progressPercent: s.optional(s.float64()),
    manifests: s.optional(s.array(s.lazy(() => taskRunManifestPropertiesResponseSchema))),
    definition: sessionActionDefinitionSummarySchema,
  },
  { additionalProperties: s.json() },
);
