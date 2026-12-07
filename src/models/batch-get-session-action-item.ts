import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { acquiredLimitSchema, type AcquiredLimit } from "./acquired-limit.js";
import { sessionActionDefinitionSchema, type SessionActionDefinition } from "./session-action-definition.js";
import {
  statusAwsDeadlineCloudOperationsApiSchema,
  type StatusAwsDeadlineCloudOperationsApi,
} from "./status-aws-deadline-cloud-operations-api.js";
import {
  taskRunManifestPropertiesResponseSchema,
  type TaskRunManifestPropertiesResponse,
} from "./task-run-manifest-properties-response.js";

export type BatchGetSessionActionItem = {
  /** The farm ID of the session action. */
  farmId: string;
  /** The queue ID of the session action. */
  queueId: string;
  /** The job ID of the session action. */
  jobId: string;
  /** The session action ID. */
  sessionActionId: string;
  /** The status of the session action. */
  status: StatusAwsDeadlineCloudOperationsApi;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The date and time the resource was updated by a worker. */
  workerUpdatedAt?: Date;
  /** The completion percentage for the session action. */
  progressPercent?: number;
  /** The manifests for the session action. */
  manifests?: TaskRunManifestPropertiesResponse[];
  /** The session ID for the session action. */
  sessionId: string;
  /** The exit code to apply to the session action. */
  processExitCode?: number;
  /** The message that communicates the progress of the session action. */
  progressMessage?: string;
  /** The limits that were acquired for the session action. */
  acquiredLimits?: AcquiredLimit[];
  /** Exactly one member is set. */
  definition: SessionActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionActionItemSchema: Schema<BatchGetSessionActionItem> =
  s.object<BatchGetSessionActionItem>(
    {
      farmId: s.string(),
      queueId: s.string(),
      jobId: s.string(),
      sessionActionId: s.string(),
      status: statusAwsDeadlineCloudOperationsApiSchema,
      startedAt: s.optional(s.dateTime()),
      endedAt: s.optional(s.dateTime()),
      workerUpdatedAt: s.optional(s.dateTime()),
      progressPercent: s.optional(s.float64()),
      manifests: s.optional(s.array(s.lazy(() => taskRunManifestPropertiesResponseSchema))),
      sessionId: s.string(),
      processExitCode: s.optional(s.int()),
      progressMessage: s.optional(s.string()),
      acquiredLimits: s.optional(s.array(s.lazy(() => acquiredLimitSchema))),
      definition: sessionActionDefinitionSchema,
    },
    { additionalProperties: s.json() },
  );
