import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetRunStatusSchema, type TargetRunStatus } from "./target-run-status.js";

export type FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request = {
  /** The run status with which to start the task. */
  targetRunStatus: TargetRunStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const farmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012RequestSchema: Schema<FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request> =
  s.object<FarmsQueuesJobsJobIdStepsStepIdTasksTaskId20231012Request>(
    {
      targetRunStatus: targetRunStatusSchema,
    },
    { additionalProperties: s.json() },
  );
