import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentsSchema, type Attachments } from "./attachments.js";
import { jobParameterSchema, type JobParameter } from "./job-parameter.js";
import {
  lifecycleStatusAwsDeadlineCloudOperationsApiSchema,
  type LifecycleStatusAwsDeadlineCloudOperationsApi,
} from "./lifecycle-status-aws-deadline-cloud-operations-api.js";
import {
  targetTaskRunStatusAwsDeadlineCloudOperationsApiSchema,
  type TargetTaskRunStatusAwsDeadlineCloudOperationsApi,
} from "./target-task-run-status-aws-deadline-cloud-operations-api.js";
import { taskRunStatusSchema, type TaskRunStatus } from "./task-run-status.js";

export type BatchGetJobItem = {
  /** The farm ID of the job. */
  farmId: string;
  /** The queue ID of the job. */
  queueId: string;
  /** The job ID. */
  jobId: string;
  /** The name of the job. */
  name: string;
  /** The life cycle status of the job. */
  lifecycleStatus: LifecycleStatusAwsDeadlineCloudOperationsApi;
  /** A message that communicates the status of the life cycle. */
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
  /** The task run status for the job. */
  taskRunStatus?: TaskRunStatus;
  /** The task status to start with on the job. */
  targetTaskRunStatus?: TargetTaskRunStatusAwsDeadlineCloudOperationsApi;
  /** The number of tasks for each run status for the job. */
  taskRunStatusCounts?: Record<string, number>;
  /** The number of times that tasks failed and were retried. */
  taskFailureRetryCount?: number;
  /** The storage profile ID associated with the job. */
  storageProfileId?: string;
  /** The number of task failures before the job stops running and is marked as FAILED. */
  maxFailedTasksCount?: number;
  /** The maximum number of retries per failed tasks. */
  maxRetriesPerTask?: number;
  /** The parameters for the job. */
  parameters?: Record<string, JobParameter>;
  attachments?: Attachments;
  /** The description of the job. */
  description?: string;
  /** The maximum number of worker hosts that can concurrently process a job. */
  maxWorkerCount?: number;
  /** The job ID for the source job. */
  sourceJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetJobItemSchema: Schema<BatchGetJobItem> = s.object<BatchGetJobItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusAwsDeadlineCloudOperationsApiSchema,
    lifecycleStatusMessage: s.string(),
    priority: s.int(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    taskRunStatus: s.optional(s.lazy(() => taskRunStatusSchema)),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusAwsDeadlineCloudOperationsApiSchema)),
    taskRunStatusCounts: s.optional(s.record(s.string(), s.int())),
    taskFailureRetryCount: s.optional(s.int()),
    storageProfileId: s.optional(s.string()),
    maxFailedTasksCount: s.optional(s.int()),
    maxRetriesPerTask: s.optional(s.int()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => jobParameterSchema),
      ),
    ),
    attachments: s.optional(s.lazy(() => attachmentsSchema)),
    description: s.optional(s.string()),
    maxWorkerCount: s.optional(s.int()),
    sourceJobId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
