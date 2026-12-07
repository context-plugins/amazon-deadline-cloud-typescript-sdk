import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a job in its lifecycle. When you change the status of the job to ARCHIVED, the job
 * can't be scheduled or archived. An archived job and its steps and tasks are deleted after 120
 * days. The job can't be recovered.
 */
export const LifecycleStatusBatchUpdateJobItem = {
  Archived: "ARCHIVED",
} as const;
export type LifecycleStatusBatchUpdateJobItem =
  | (typeof LifecycleStatusBatchUpdateJobItem)[keyof typeof LifecycleStatusBatchUpdateJobItem]
  | (string & {});

export const lifecycleStatusBatchUpdateJobItemSchema: EnumSchema<LifecycleStatusBatchUpdateJobItem> =
  s.enumOf<LifecycleStatusBatchUpdateJobItem>(LifecycleStatusBatchUpdateJobItem);
