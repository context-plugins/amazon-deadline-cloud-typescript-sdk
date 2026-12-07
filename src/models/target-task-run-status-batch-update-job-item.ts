import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to update the job's tasks to. */
export const TargetTaskRunStatusBatchUpdateJobItem = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusBatchUpdateJobItem =
  | (typeof TargetTaskRunStatusBatchUpdateJobItem)[keyof typeof TargetTaskRunStatusBatchUpdateJobItem]
  | (string & {});

export const targetTaskRunStatusBatchUpdateJobItemSchema: EnumSchema<TargetTaskRunStatusBatchUpdateJobItem> =
  s.enumOf<TargetTaskRunStatusBatchUpdateJobItem>(TargetTaskRunStatusBatchUpdateJobItem);
