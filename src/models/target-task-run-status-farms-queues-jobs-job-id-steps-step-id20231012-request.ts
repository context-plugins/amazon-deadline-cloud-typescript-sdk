import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The task status to update the step's tasks to. */
export const TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request = {
  Ready: "READY",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
  Canceled: "CANCELED",
  Suspended: "SUSPENDED",
  Pending: "PENDING",
} as const;
export type TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request =
  | (typeof TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request)[keyof typeof TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request]
  | (string & {});

export const targetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012RequestSchema: EnumSchema<TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request> =
  s.enumOf<TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request>(
    TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request,
  );
