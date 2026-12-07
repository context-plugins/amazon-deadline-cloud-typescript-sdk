import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runStatusSchema, type RunStatus } from "./run-status.js";
import { targetRunStatusSchema, type TargetRunStatus } from "./target-run-status.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type BatchGetTaskItem = {
  /** The farm ID of the task. */
  farmId: string;
  /** The queue ID of the task. */
  queueId: string;
  /** The job ID of the task. */
  jobId: string;
  /** The step ID of the task. */
  stepId: string;
  /** The task ID. */
  taskId: string;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The run status of the task. */
  runStatus: RunStatus;
  /** The run status with which to start the task. */
  targetRunStatus?: TargetRunStatus;
  /** The number of times the task failed and was retried. */
  failureRetryCount?: number;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The latest session action for the task. */
  latestSessionActionId?: string;
  /** The parameters for the task. */
  parameters?: Record<string, TaskParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTaskItemSchema: Schema<BatchGetTaskItem> = s.object<BatchGetTaskItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    taskId: s.string(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    runStatus: runStatusSchema,
    targetRunStatus: s.optional(s.lazy(() => targetRunStatusSchema)),
    failureRetryCount: s.optional(s.int()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    latestSessionActionId: s.optional(s.string()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => taskParameterValueSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
