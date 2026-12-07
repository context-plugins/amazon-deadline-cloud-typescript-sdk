import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusJobSummarySchema,
  type LifecycleStatusJobSummary,
} from "./lifecycle-status-job-summary.js";
import {
  targetTaskRunStatusVariantDhwgbsSchema,
  type TargetTaskRunStatusVariantDhwgbs,
} from "./target-task-run-status-variant-dhwgbs.js";
import {
  taskRunStatusJobSummarySchema,
  type TaskRunStatusJobSummary,
} from "./task-run-status-job-summary.js";

export type JobSummary = {
  /** The job ID. */
  jobId: string;
  /** The job name. */
  name: string;
  /** The life cycle status. */
  lifecycleStatus: LifecycleStatusJobSummary;
  /** The life cycle status message. */
  lifecycleStatusMessage: string;
  /** The job priority. */
  priority: number;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /**
   * The task run status for the job. PENDING–pending and waiting for resources. READY–ready to be
   * processed. ASSIGNED–assigned and will run next on a worker. SCHEDULED–scheduled to be run on a
   * worker. INTERRUPTING–being interrupted. RUNNING–running on a worker. SUSPENDED–the task is
   * suspended. CANCELED–the task has been canceled. FAILED–the task has failed. SUCCEEDED–the task
   * has succeeded.
   */
  taskRunStatus?: TaskRunStatusJobSummary;
  /** The task status to update the job's tasks to. */
  targetTaskRunStatus?: TargetTaskRunStatusVariantDhwgbs;
  /** The number of tasks running on the job. */
  taskRunStatusCounts?: Record<string, number>;
  /** The total number of times tasks from the job failed and were retried. */
  taskFailureRetryCount?: number;
  /** The number of task failures before the job stops running and is marked as FAILED. */
  maxFailedTasksCount?: number;
  /** The maximum number of retries for a job. */
  maxRetriesPerTask?: number;
  /**
   * The maximum number of worker hosts that can concurrently process a job. When the maxWorkerCount
   * is reached, no more workers will be assigned to process the job, even if the fleets assigned to
   * the job's queue has available workers. You can't set the maxWorkerCount to 0. If you set it to
   * -1, there is no maximum number of workers. If you don't specify the maxWorkerCount, the default
   * is -1.
   */
  maxWorkerCount?: number;
  /** The job ID for the source job. */
  sourceJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSummarySchema: Schema<JobSummary> = s.object<JobSummary>(
  {
    jobId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusJobSummarySchema,
    lifecycleStatusMessage: s.string(),
    priority: s.int(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    taskRunStatus: s.optional(s.lazy(() => taskRunStatusJobSummarySchema)),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusVariantDhwgbsSchema)),
    taskRunStatusCounts: s.optional(s.record(s.string(), s.int())),
    taskFailureRetryCount: s.optional(s.int()),
    maxFailedTasksCount: s.optional(s.int()),
    maxRetriesPerTask: s.optional(s.int()),
    maxWorkerCount: s.optional(s.int()),
    sourceJobId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
