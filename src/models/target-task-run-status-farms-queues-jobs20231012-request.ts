import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The initial job status when it is created. Jobs that are created with a SUSPENDED status will not
 * run until manually requeued.
 */
export const TargetTaskRunStatusFarmsQueuesJobs20231012Request = {
  Ready: "READY",
  Suspended: "SUSPENDED",
} as const;
export type TargetTaskRunStatusFarmsQueuesJobs20231012Request =
  | (typeof TargetTaskRunStatusFarmsQueuesJobs20231012Request)[keyof typeof TargetTaskRunStatusFarmsQueuesJobs20231012Request]
  | (string & {});

export const targetTaskRunStatusFarmsQueuesJobs20231012RequestSchema: EnumSchema<TargetTaskRunStatusFarmsQueuesJobs20231012Request> =
  s.enumOf<TargetTaskRunStatusFarmsQueuesJobs20231012Request>(
    TargetTaskRunStatusFarmsQueuesJobs20231012Request,
  );
