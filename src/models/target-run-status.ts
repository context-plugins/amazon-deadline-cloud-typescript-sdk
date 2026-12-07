import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status with which to start the task. */
export const TargetRunStatus = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetRunStatus = (typeof TargetRunStatus)[keyof typeof TargetRunStatus] | (string & {});

export const targetRunStatusSchema: EnumSchema<TargetRunStatus> = s.enumOf<TargetRunStatus>(TargetRunStatus);
