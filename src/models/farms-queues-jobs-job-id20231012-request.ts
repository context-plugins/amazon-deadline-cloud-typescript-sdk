import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifecycleStatusFarmsQueuesJobsJobId20231012RequestSchema,
  type LifecycleStatusFarmsQueuesJobsJobId20231012Request,
} from "./lifecycle-status-farms-queues-jobs-job-id20231012-request.js";
import {
  targetTaskRunStatusVariantDhwgbsSchema,
  type TargetTaskRunStatusVariantDhwgbs,
} from "./target-task-run-status-variant-dhwgbs.js";

export type FarmsQueuesJobsJobId20231012Request = {
  /** The task status to update the job's tasks to. */
  targetTaskRunStatus?: TargetTaskRunStatusVariantDhwgbs;
  /** The updated job priority. */
  priority?: number;
  /** The number of task failures before the job stops running and is marked as FAILED. */
  maxFailedTasksCount?: number;
  /** The maximum number of retries for a job. */
  maxRetriesPerTask?: number;
  /**
   * The status of a job in its lifecycle. When you change the status of the job to ARCHIVED, the
   * job can't be scheduled or archived. An archived jobs and its steps and tasks are deleted after
   * 120 days. The job can't be recovered.
   */
  lifecycleStatus?: LifecycleStatusFarmsQueuesJobsJobId20231012Request;
  /**
   * The maximum number of worker hosts that can concurrently process a job. When the maxWorkerCount
   * is reached, no more workers will be assigned to process the job, even if the fleets assigned to
   * the job's queue has available workers. You can't set the maxWorkerCount to 0. If you set it to
   * -1, there is no maximum number of workers. If you don't specify the maxWorkerCount, the default
   * is -1. The maximum number of workers that can process tasks in the job.
   */
  maxWorkerCount?: number;
  /** The updated job name. */
  name?: string;
  /** The updated job description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobId20231012RequestSchema: Schema<FarmsQueuesJobsJobId20231012Request> =
  s.object<FarmsQueuesJobsJobId20231012Request>(
    {
      targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusVariantDhwgbsSchema)),
      priority: s.optional(s.int()),
      maxFailedTasksCount: s.optional(s.int()),
      maxRetriesPerTask: s.optional(s.int()),
      lifecycleStatus: s.optional(s.lazy(() => lifecycleStatusFarmsQueuesJobsJobId20231012RequestSchema)),
      maxWorkerCount: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
