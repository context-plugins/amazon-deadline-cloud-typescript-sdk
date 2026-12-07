import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status of the task. */
export const RunStatusTaskSummary = {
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
export type RunStatusTaskSummary =
  | (typeof RunStatusTaskSummary)[keyof typeof RunStatusTaskSummary]
  | (string & {});

export const runStatusTaskSummarySchema: EnumSchema<RunStatusTaskSummary> =
  s.enumOf<RunStatusTaskSummary>(RunStatusTaskSummary);
