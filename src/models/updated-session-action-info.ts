import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { completedStatusSchema, type CompletedStatus } from "./completed-status.js";
import {
  taskRunManifestPropertiesRequestSchema,
  type TaskRunManifestPropertiesRequest,
} from "./task-run-manifest-properties-request.js";

export type UpdatedSessionActionInfo = {
  /** The status of the session upon completion. */
  completedStatus?: CompletedStatus;
  /**
   * The process exit code. The default Deadline Cloud worker agent converts unsigned 32-bit exit
   * codes to signed 32-bit exit codes.
   */
  processExitCode?: number;
  /** A message to indicate the progress of the updated session action. */
  progressMessage?: string;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The updated time. */
  updatedAt?: Date;
  /** The percentage completed. */
  progressPercent?: number;
  /**
   * A list of output manifest properties reported by the worker agent, with each entry
   * corresponding to a manifest property in the job.
   */
  manifests?: TaskRunManifestPropertiesRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedSessionActionInfoSchema: Schema<UpdatedSessionActionInfo> =
  s.object<UpdatedSessionActionInfo>(
    {
      completedStatus: s.optional(s.lazy(() => completedStatusSchema)),
      processExitCode: s.optional(s.int()),
      progressMessage: s.optional(s.string()),
      startedAt: s.optional(s.dateTime()),
      endedAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      progressPercent: s.optional(s.float64()),
      manifests: s.optional(s.array(s.lazy(() => taskRunManifestPropertiesRequestSchema))),
    },
    { additionalProperties: s.json() },
  );
