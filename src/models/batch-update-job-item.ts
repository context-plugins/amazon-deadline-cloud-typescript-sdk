import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusBatchUpdateJobItemSchema,
  type LifecycleStatusBatchUpdateJobItem,
} from "./lifecycle-status-batch-update-job-item.js";
import {
  targetTaskRunStatusBatchUpdateJobItemSchema,
  type TargetTaskRunStatusBatchUpdateJobItem,
} from "./target-task-run-status-batch-update-job-item.js";

export type BatchUpdateJobItem = {
  /** The farm ID of the job to update. */
  farmId: string;
  /** The queue ID of the job to update. */
  queueId: string;
  /** The job ID of the job to update. */
  jobId: string;
  /** The task status to update the job's tasks to. */
  targetTaskRunStatus?: TargetTaskRunStatusBatchUpdateJobItem;
  /** The job priority to update. */
  priority?: number;
  /** The number of task failures before the job stops running and is marked as FAILED. */
  maxFailedTasksCount?: number;
  /** The maximum number of retries per failed tasks. */
  maxRetriesPerTask?: number;
  /**
   * The status of a job in its lifecycle. When you change the status of the job to ARCHIVED, the
   * job can't be scheduled or archived. An archived job and its steps and tasks are deleted after
   * 120 days. The job can't be recovered.
   */
  lifecycleStatus?: LifecycleStatusBatchUpdateJobItem;
  /** The maximum number of worker hosts that can concurrently process a job. */
  maxWorkerCount?: number;
  /** The name of the job to update. */
  name?: string;
  /** The description of the job to update. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateJobItemSchema: Schema<BatchUpdateJobItem> = s.object<BatchUpdateJobItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusBatchUpdateJobItemSchema)),
    priority: s.optional(s.int()),
    maxFailedTasksCount: s.optional(s.int()),
    maxRetriesPerTask: s.optional(s.int()),
    lifecycleStatus: s.optional(s.lazy(() => lifecycleStatusBatchUpdateJobItemSchema)),
    maxWorkerCount: s.optional(s.int()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
