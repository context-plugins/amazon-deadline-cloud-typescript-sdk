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
import {
  targetTaskRunStatusBatchGetStepItemSchema,
  type TargetTaskRunStatusBatchGetStepItem,
} from "./target-task-run-status-batch-get-step-item.js";
import {
  taskRunStatusBatchGetStepItemSchema,
  type TaskRunStatusBatchGetStepItem,
} from "./task-run-status-batch-get-step-item.js";

export type BatchGetStepItem = {
  /** The farm ID of the step. */
  farmId: string;
  /** The queue ID of the step. */
  queueId: string;
  /** The job ID of the step. */
  jobId: string;
  /** The step ID. */
  stepId: string;
  /** The name of the step. */
  name: string;
  /** The life cycle status of the step. */
  lifecycleStatus: LifecycleStatusBatchGetStepItem;
  /** A message that communicates the status of the life cycle. */
  lifecycleStatusMessage?: string;
  /** The task run status for the step. */
  taskRunStatus: TaskRunStatusBatchGetStepItem;
  /** The number of tasks for each run status for the step. */
  taskRunStatusCounts: Record<string, number>;
  /** The number of times that tasks failed and were retried. */
  taskFailureRetryCount?: number;
  /** The task status to start with on the step. */
  targetTaskRunStatus?: TargetTaskRunStatusBatchGetStepItem;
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
  /** The description of the step. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStepItemSchema: Schema<BatchGetStepItem> = s.object<BatchGetStepItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusBatchGetStepItemSchema,
    lifecycleStatusMessage: s.optional(s.string()),
    taskRunStatus: taskRunStatusBatchGetStepItemSchema,
    taskRunStatusCounts: s.record(s.string(), s.int()),
    taskFailureRetryCount: s.optional(s.int()),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusBatchGetStepItemSchema)),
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
