import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status for the task. */
export const RunStatusAwsDeadlineCloudTasksApi = {
  Pending: "PENDING",
  Ready: "READY",
  Assigned: "ASSIGNED",
  Starting: "STARTING",
  Scheduled: "SCHEDULED",
  Interrupting: "INTERRUPTING",
  Running: "RUNNING",
  Suspended: "SUSPENDED",
  Canceled: "CANCELED",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  NotCompatible: "NOT_COMPATIBLE",
} as const;
export type RunStatusAwsDeadlineCloudTasksApi =
  | (typeof RunStatusAwsDeadlineCloudTasksApi)[keyof typeof RunStatusAwsDeadlineCloudTasksApi]
  | (string & {});

export const runStatusAwsDeadlineCloudTasksApiSchema: EnumSchema<RunStatusAwsDeadlineCloudTasksApi> =
  s.enumOf<RunStatusAwsDeadlineCloudTasksApi>(RunStatusAwsDeadlineCloudTasksApi);
