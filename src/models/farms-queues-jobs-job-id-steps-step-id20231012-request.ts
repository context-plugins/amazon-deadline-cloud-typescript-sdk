import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012RequestSchema,
  type TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request,
} from "./target-task-run-status-farms-queues-jobs-job-id-steps-step-id20231012-request.js";

export type FarmsQueuesJobsJobIdStepsStepId20231012Request = {
  /** The task status to update the step's tasks to. */
  targetTaskRunStatus: TargetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobIdStepsStepId20231012RequestSchema: Schema<FarmsQueuesJobsJobIdStepsStepId20231012Request> =
  s.object<FarmsQueuesJobsJobIdStepsStepId20231012Request>(
    {
      targetTaskRunStatus: targetTaskRunStatusFarmsQueuesJobsJobIdStepsStepId20231012RequestSchema,
    },
    { additionalProperties: s.json() },
  );
