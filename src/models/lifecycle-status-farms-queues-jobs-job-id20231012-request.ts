import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a job in its lifecycle. When you change the status of the job to ARCHIVED, the job
 * can't be scheduled or archived. An archived jobs and its steps and tasks are deleted after 120
 * days. The job can't be recovered.
 */
export const LifecycleStatusFarmsQueuesJobsJobId20231012Request = {
  Archived: "ARCHIVED",
} as const;
export type LifecycleStatusFarmsQueuesJobsJobId20231012Request =
  | (typeof LifecycleStatusFarmsQueuesJobsJobId20231012Request)[keyof typeof LifecycleStatusFarmsQueuesJobsJobId20231012Request]
  | (string & {});

export const lifecycleStatusFarmsQueuesJobsJobId20231012RequestSchema: EnumSchema<LifecycleStatusFarmsQueuesJobsJobId20231012Request> =
  s.enumOf<LifecycleStatusFarmsQueuesJobsJobId20231012Request>(
    LifecycleStatusFarmsQueuesJobsJobId20231012Request,
  );
