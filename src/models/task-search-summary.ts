import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runStatusSchema, type RunStatus } from "./run-status.js";
import {
  targetRunStatusAwsDeadlineCloudSearchApiSchema,
  type TargetRunStatusAwsDeadlineCloudSearchApi,
} from "./target-run-status-aws-deadline-cloud-search-api.js";
import { taskParameterValueSchema, type TaskParameterValue } from "./task-parameter-value.js";

export type TaskSearchSummary = {
  /** The task ID. */
  taskId?: string;
  /** The step ID. */
  stepId?: string;
  /** The job ID. */
  jobId?: string;
  /** The queue ID. */
  queueId?: string;
  /** The run status of the task. */
  runStatus?: RunStatus;
  /** The run status that the task is being updated to. */
  targetRunStatus?: TargetRunStatusAwsDeadlineCloudSearchApi;
  /** The parameters to search for. */
  parameters?: Record<string, TaskParameterValue>;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskSearchSummarySchema: Schema<TaskSearchSummary> = s.object<TaskSearchSummary>(
  {
    taskId: s.optional(s.string()),
    stepId: s.optional(s.string()),
    jobId: s.optional(s.string()),
    queueId: s.optional(s.string()),
    runStatus: s.optional(s.lazy(() => runStatusSchema)),
    targetRunStatus: s.optional(s.lazy(() => targetRunStatusAwsDeadlineCloudSearchApiSchema)),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => taskParameterValueSchema),
      ),
    ),
    failureRetryCount: s.optional(s.int()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    latestSessionActionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
