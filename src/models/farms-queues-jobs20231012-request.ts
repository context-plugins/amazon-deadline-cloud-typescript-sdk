import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentsSchema, type Attachments } from "./attachments.js";
import { jobParameterSchema, type JobParameter } from "./job-parameter.js";
import {
  targetTaskRunStatusFarmsQueuesJobs20231012RequestSchema,
  type TargetTaskRunStatusFarmsQueuesJobs20231012Request,
} from "./target-task-run-status-farms-queues-jobs20231012-request.js";
import {
  templateTypeAwsDeadlineCloudJobsApiSchema,
  type TemplateTypeAwsDeadlineCloudJobsApi,
} from "./template-type-aws-deadline-cloud-jobs-api.js";

export type FarmsQueuesJobs20231012Request = {
  /** The job template to use for this job. */
  template?: string;
  /** The file type for the job template. */
  templateType?: TemplateTypeAwsDeadlineCloudJobsApi;
  /**
   * The priority of the job. The highest priority (first scheduled) is 100. When two jobs have the
   * same priority, the oldest job is scheduled first.
   */
  priority: number;
  /** The parameters for the job. */
  parameters?: Record<string, JobParameter>;
  attachments?: Attachments;
  /** The storage profile ID for the storage profile to connect to the job. */
  storageProfileId?: string;
  /**
   * The initial job status when it is created. Jobs that are created with a SUSPENDED status will
   * not run until manually requeued.
   */
  targetTaskRunStatus?: TargetTaskRunStatusFarmsQueuesJobs20231012Request;
  /** The number of task failures before the job stops running and is marked as FAILED. */
  maxFailedTasksCount?: number;
  /** The maximum number of retries for each task. */
  maxRetriesPerTask?: number;
  /**
   * The maximum number of worker hosts that can concurrently process a job. When the maxWorkerCount
   * is reached, no more workers will be assigned to process the job, even if the fleets assigned to
   * the job's queue has available workers. You can't set the maxWorkerCount to 0. If you set it to
   * -1, there is no maximum number of workers. If you don't specify the maxWorkerCount, Deadline
   * Cloud won't throttle the number of workers used to process the job.
   */
  maxWorkerCount?: number;
  /** The job ID for the source job. */
  sourceJobId?: string;
  /** A custom name to override the job name derived from the job template. */
  nameOverride?: string;
  /** A custom description to override the job description derived from the job template. */
  descriptionOverride?: string;
  /**
   * The tags to add to your job. Each tag consists of a tag key and a tag value. Tag keys and
   * values are both required, but tag values can be empty strings.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobs20231012RequestSchema: Schema<FarmsQueuesJobs20231012Request> =
  s.object<FarmsQueuesJobs20231012Request>(
    {
      template: s.optional(s.string()),
      templateType: s.optional(s.lazy(() => templateTypeAwsDeadlineCloudJobsApiSchema)),
      priority: s.int(),
      parameters: s.optional(
        s.record(
          s.string(),
          s.lazy(() => jobParameterSchema),
        ),
      ),
      attachments: s.optional(s.lazy(() => attachmentsSchema)),
      storageProfileId: s.optional(s.string()),
      targetTaskRunStatus: s.optional(s.lazy(() => targetTaskRunStatusFarmsQueuesJobs20231012RequestSchema)),
      maxFailedTasksCount: s.optional(s.int()),
      maxRetriesPerTask: s.optional(s.int()),
      maxWorkerCount: s.optional(s.int()),
      sourceJobId: s.optional(s.string()),
      nameOverride: s.optional(s.string()),
      descriptionOverride: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
