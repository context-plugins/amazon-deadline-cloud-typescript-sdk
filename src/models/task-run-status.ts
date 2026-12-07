import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task run status for the job. */
export const TaskRunStatus = {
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
export type TaskRunStatus = (typeof TaskRunStatus)[keyof typeof TaskRunStatus] | (string & {});

export const taskRunStatusSchema: EnumSchema<TaskRunStatus> = s.enumOf<TaskRunStatus>(TaskRunStatus);
