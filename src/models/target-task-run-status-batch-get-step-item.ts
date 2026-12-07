import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to start with on the step. */
export const TargetTaskRunStatusBatchGetStepItem = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusBatchGetStepItem =
  | (typeof TargetTaskRunStatusBatchGetStepItem)[keyof typeof TargetTaskRunStatusBatchGetStepItem]
  | (string & {});

export const targetTaskRunStatusBatchGetStepItemSchema: EnumSchema<TargetTaskRunStatusBatchGetStepItem> =
  s.enumOf<TargetTaskRunStatusBatchGetStepItem>(TargetTaskRunStatusBatchGetStepItem);
