import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status of the task. */
export const RunStatus = {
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
export type RunStatus = (typeof RunStatus)[keyof typeof RunStatus] | (string & {});

export const runStatusSchema: EnumSchema<RunStatus> = s.enumOf<RunStatus>(RunStatus);
