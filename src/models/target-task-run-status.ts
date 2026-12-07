import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status with which the job started. */
export const TargetTaskRunStatus = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatus =
  | (typeof TargetTaskRunStatus)[keyof typeof TargetTaskRunStatus]
  | (string & {});

export const targetTaskRunStatusSchema: EnumSchema<TargetTaskRunStatus> =
  s.enumOf<TargetTaskRunStatus>(TargetTaskRunStatus);
