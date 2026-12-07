import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentsSchema, type Attachments } from "./attachments.js";
import { jobParameterSchema, type JobParameter } from "./job-parameter.js";
import { lifecycleStatusSchema, type LifecycleStatus } from "./lifecycle-status.js";
import { targetTaskRunStatusSchema, type TargetTaskRunStatus } from "./target-task-run-status.js";
import { taskRunStatusSchema, type TaskRunStatus } from "./task-run-status.js";

export type GetJobResponse = {
  /** The job ID. */
  jobId: string;
  /** The name of the job. */
  name: string;
  /** The life cycle status for the job. */
  lifecycleStatus: LifecycleStatus;
  /** A message that communicates the status of the life cycle for the job. */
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
  /** The task status with which the job started. */
  targetTaskRunStatus?: TargetTaskRunStatus;
  /** The number of tasks running on the job. */
  taskRunStatusCounts?: Record<string, number>;
  /** The total number of times tasks from the job failed and were retried. */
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
  /**
   * The description of the job. This field can store any content. Escape or encode this content
   * before displaying it on a webpage or any other system that might interpret the content of this
   * field.
   */
  description?: string;
  /**
   * The maximum number of worker hosts that can concurrently process a job. When the maxWorkerCount
   * is reached, no more workers will be assigned to process the job, even if the fleets assigned to
   * the job's queue has available workers. If you don't set the maxWorkerCount when you create a
   * job, this value is not returned in the response.
   */
  maxWorkerCount?: number;
  /** The job ID for the source job. */
  sourceJobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobResponseSchema: Schema<GetJobResponse> = s.object<GetJobResponse>(
  {
    jobId: s.string(),
    name: s.string(),
    lifecycleStatus: lifecycleStatusSchema,
    lifecycleStatusMessage: s.string(),
    priority: s.int(),
    createdAt: s.dateTime(),
    createdBy: s.string(),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    taskRunStatus: s.optional(s.lazy(() => taskRunStatusSchema)),
    targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusSchema)),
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
