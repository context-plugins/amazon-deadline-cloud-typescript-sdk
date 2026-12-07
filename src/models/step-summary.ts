import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencyCountsSchema, type DependencyCounts } from "./dependency-counts.js";
import {
  lifecycleStatusStepSummarySchema,
  type LifecycleStatusStepSummary,
} from "./lifecycle-status-step-summary.js";
import {
  targetTaskRunStatusStepSummarySchema,
  type TargetTaskRunStatusStepSummary,
} from "./target-task-run-status-step-summary.js";
import {
  taskRunStatusStepSummarySchema,
  type TaskRunStatusStepSummary,
} from "./task-run-status-step-summary.js";

export type StepSummary = {
  /** The step ID. */
  stepId: string;
  /** The name of the step. */
  name: string;
  /** The life cycle status. */
  lifecycleStatus: LifecycleStatusStepSummary;
  /** A message that describes the lifecycle of the step. */
  lifecycleStatusMessage?: string;
  /**
   * The task run status for the job. PENDING–pending and waiting for resources. READY–ready to
   * process. ASSIGNED–assigned and will run next on a worker. SCHEDULED–scheduled to run on a
   * worker. INTERRUPTING–being interrupted. RUNNING–running on a worker. SUSPENDED–the task is
   * suspended. CANCELED–the task has been canceled. FAILED–the task has failed. SUCCEEDED–the task
   * has succeeded.
   */
  taskRunStatus: TaskRunStatusStepSummary;
  /** The number of tasks running on the job. */
  taskRunStatusCounts: Record<string, number>;
  /** The total number of times tasks from the step failed and were retried. */
  taskFailureRetryCount?: number;
  /** The task status to update the job's tasks to. */
  targetTaskRunStatus?: TargetTaskRunStatusStepSummary;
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
  dependencyCounts?: DependencyCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSummarySchema: Schema<StepSummary> = s.object<StepSummary>(
  {
    stepId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusStepSummarySchema,
    lifecycleStatusMessage: s.optional(s.string()),
    taskRunStatus: taskRunStatusStepSummarySchema,
    taskRunStatusCounts: s.record(s.string(), s.int()),
    taskFailureRetryCount: s.optional(s.int()),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusStepSummarySchema)),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    dependencyCounts: s.optional(s.lazy(() => dependencyCountsSchema)),
  },
  { additionalProperties: s.json() },
);
