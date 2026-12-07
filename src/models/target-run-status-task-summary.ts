import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The run status on which the started. */
export const TargetRunStatusTaskSummary = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetRunStatusTaskSummary =
  | (typeof TargetRunStatusTaskSummary)[keyof typeof TargetRunStatusTaskSummary]
  | (string & {});

export const targetRunStatusTaskSummarySchema: EnumSchema<TargetRunStatusTaskSummary> =
  s.enumOf<TargetRunStatusTaskSummary>(TargetRunStatusTaskSummary);
