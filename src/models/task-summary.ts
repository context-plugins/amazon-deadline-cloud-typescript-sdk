import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runStatusTaskSummarySchema, type RunStatusTaskSummary } from "./run-status-task-summary.js";
import {
  targetRunStatusTaskSummarySchema,
  type TargetRunStatusTaskSummary,
} from "./target-run-status-task-summary.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type TaskSummary = {
  /** The task ID. */
  taskId: string;
  /** The date and time the resource was created. */
  createdAt: Date;
  /** The user or system that created this resource. */
  createdBy: string;
  /** The run status of the task. */
  runStatus: RunStatusTaskSummary;
  /** The run status on which the started. */
  targetRunStatus?: TargetRunStatusTaskSummary;
  /** The number of times that the task failed and was retried. */
  failureRetryCount?: number;
  /** The date and time the resource started running. */
  startedAt?: Date;
  /** The date and time the resource ended running. */
  endedAt?: Date;
  /** The date and time the resource was updated. */
  updatedAt?: Date;
  /** The user or system that updated this resource. */
  updatedBy?: string;
  /** The latest session action ID for the task. */
  latestSessionActionId?: string;
  /** The task parameters. */
  parameters?: Record<string, TaskParameterValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSummarySchema: Schema<TaskSummary> = s.object<TaskSummary>(
  {
    taskId: s.string(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    runStatus: runStatusTaskSummarySchema,
    targetRunStatus: s.optional(s.lazy(() => targetRunStatusTaskSummarySchema)),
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
