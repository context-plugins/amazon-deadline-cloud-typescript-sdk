import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task run status for the step. */
export const TaskRunStatusBatchGetStepItem = {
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
export type TaskRunStatusBatchGetStepItem =
  | (typeof TaskRunStatusBatchGetStepItem)[keyof typeof TaskRunStatusBatchGetStepItem]
  | (string & {});

export const taskRunStatusBatchGetStepItemSchema: EnumSchema<TaskRunStatusBatchGetStepItem> =
  s.enumOf<TaskRunStatusBatchGetStepItem>(TaskRunStatusBatchGetStepItem);
