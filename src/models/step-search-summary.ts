import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusStepSearchSummarySchema,
  type LifecycleStatusStepSearchSummary,
} from "./lifecycle-status-step-search-summary.js";
import { parameterSpaceSchema, type ParameterSpace } from "./parameter-space.js";
import {
  targetTaskRunStatusVariantDhwgbsSchema,
  type TargetTaskRunStatusVariantDhwgbs,
} from "./target-task-run-status-variant-dhwgbs.js";
import {
  taskRunStatusJobSummarySchema,
  type TaskRunStatusJobSummary,
} from "./task-run-status-job-summary.js";

export type StepSearchSummary = {
  /** The step ID. */
  stepId?: string;
  /** The job ID. */
  jobId?: string;
  /** The queue ID. */
  queueId?: string;
  /** The step name. */
  name?: string;
  /** The life cycle status. */
  lifecycleStatus?: LifecycleStatusStepSearchSummary;
  /** The life cycle status message. */
  lifecycleStatusMessage?: string;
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
  /** The total number of times tasks from the step failed and were retried. */
  taskFailureRetryCount?: number;
  /** The date and time the resource was created. */
  createdAt?: Date;
  /** The user or system that created this resource. */
  createdBy?: string;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  parameterSpace?: ParameterSpace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSearchSummarySchema: Schema<StepSearchSummary> = s.object<StepSearchSummary>(
  {
    stepId: s.optional(s.string()),
    jobId: s.optional(s.string()),
    queueId: s.optional(s.string()),
    name: s.optional(s.string()),
    lifecycleStatus: s.optional(s.lazy(() => lifecycleStatusStepSearchSummarySchema)),
    lifecycleStatusMessage: s.optional(s.string()),
    taskRunStatus: s.optional(s.lazy(() => taskRunStatusJobSummarySchema)),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusVariantDhwgbsSchema)),
    taskRunStatusCounts: s.optional(s.record(s.string(), s.int())),
    taskFailureRetryCount: s.optional(s.int()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    parameterSpace: s.optional(s.lazy(() => parameterSpaceSchema)),
  },
  { additionalProperties: s.json() },
);
