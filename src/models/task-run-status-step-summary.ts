import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The task run status for the job. PENDING–pending and waiting for resources. READY–ready to
 * process. ASSIGNED–assigned and will run next on a worker. SCHEDULED–scheduled to run on a worker.
 * INTERRUPTING–being interrupted. RUNNING–running on a worker. SUSPENDED–the task is suspended.
 * CANCELED–the task has been canceled. FAILED–the task has failed. SUCCEEDED–the task has
 * succeeded.
 */
export const TaskRunStatusStepSummary = {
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
export type TaskRunStatusStepSummary =
  | (typeof TaskRunStatusStepSummary)[keyof typeof TaskRunStatusStepSummary]
  | (string & {});

export const taskRunStatusStepSummarySchema: EnumSchema<TaskRunStatusStepSummary> =
  s.enumOf<TaskRunStatusStepSummary>(TaskRunStatusStepSummary);
