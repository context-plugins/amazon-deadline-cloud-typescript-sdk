import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dependencyCountsSchema, type DependencyCounts } from "./dependency-counts.js";
import {
  lifecycleStatusBatchGetStepItemSchema,
  type LifecycleStatusBatchGetStepItem,
} from "./lifecycle-status-batch-get-step-item.js";
import { parameterSpaceSchema, type ParameterSpace } from "./parameter-space.js";
import {
  stepRequiredCapabilitiesSchema,
  type StepRequiredCapabilities,
} from "./step-required-capabilities.js";
import { targetTaskRunStatusSchema, type TargetTaskRunStatus } from "./target-task-run-status.js";
import { taskRunStatusSchema, type TaskRunStatus } from "./task-run-status.js";

export type GetStepResponse = {
  /** The step ID. */
  stepId: string;
  /** The name of the step. */
  name: string;
  /** The life cycle status of the step. */
  lifecycleStatus: LifecycleStatusBatchGetStepItem;
  /** A message that describes the lifecycle status of the step. */
  lifecycleStatusMessage?: string;
  /** The task run status for the job. */
  taskRunStatus: TaskRunStatus;
  /** The number of tasks running on the job. */
  taskRunStatusCounts: Record<string, number>;
  /** The total number of times tasks from the step failed and were retried. */
  taskFailureRetryCount?: number;
  /** The task status with which the job started. */
  targetTaskRunStatus?: TargetTaskRunStatus;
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
  requiredCapabilities?: StepRequiredCapabilities;
  parameterSpace?: ParameterSpace;
  /**
   * The description of the step. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStepResponseSchema: Schema<GetStepResponse> = s.object<GetStepResponse>(
  {
    stepId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusBatchGetStepItemSchema,
    lifecycleStatusMessage: s.optional(s.string()),
    taskRunStatus: taskRunStatusSchema,
    taskRunStatusCounts: s.record(s.string(), s.int()),
    taskFailureRetryCount: s.optional(s.int()),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusSchema)),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    dependencyCounts: s.optional(s.lazy(() => dependencyCountsSchema)),
    requiredCapabilities: s.optional(s.lazy(() => stepRequiredCapabilitiesSchema)),
    parameterSpace: s.optional(s.lazy(() => parameterSpaceSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
