import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to update the job's tasks to. */
export const TargetTaskRunStatusStepSummary = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusStepSummary =
  | (typeof TargetTaskRunStatusStepSummary)[keyof typeof TargetTaskRunStatusStepSummary]
  | (string & {});

export const targetTaskRunStatusStepSummarySchema: EnumSchema<TargetTaskRunStatusStepSummary> =
  s.enumOf<TargetTaskRunStatusStepSummary>(TargetTaskRunStatusStepSummary);
