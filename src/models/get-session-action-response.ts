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

export type GetSessionActionResponse = {
  /** The session action ID. */
  sessionActionId: string;
  /** The status of the session action. */
  status: StatusAwsDeadlineCloudOperationsApi;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The Linux timestamp of the date and time the session action was last updated. */
  workerUpdatedAt?: Date;
  /** The percentage completed for a session action. */
  progressPercent?: number;
  /** The list of manifest properties that describe file attachments for the task run. */
  manifests?: TaskRunManifestPropertiesResponse[];
  /** The session ID for the session action. */
  sessionId: string;
  /**
   * The process exit code. The default Deadline Cloud worker agent converts unsigned 32-bit exit
   * codes to signed 32-bit exit codes.
   */
  processExitCode?: number;
  /** The message that communicates the progress of the session action. */
  progressMessage?: string;
  /**
   * The limits and their amounts acquired during a session action. If no limits were acquired
   * during the session, this field isn't returned.
   */
  acquiredLimits?: AcquiredLimit[];
  /** Exactly one member is set. */
  definition: SessionActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionActionResponseSchema: Schema<GetSessionActionResponse> =
  s.object<GetSessionActionResponse>(
    {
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
