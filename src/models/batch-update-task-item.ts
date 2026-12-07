import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetRunStatusSchema, type TargetRunStatus } from "./target-run-status.js";

export type BatchUpdateTaskItem = {
  /** The farm ID of the task to update. */
  farmId: string;
  /** The queue ID of the task to update. */
  queueId: string;
  /** The job ID of the task to update. */
  jobId: string;
  /** The step ID of the task to update. */
  stepId: string;
  /** The task ID of the task to update. */
  taskId: string;
  /** The run status with which to start the task. */
  targetRunStatus: TargetRunStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateTaskItemSchema: Schema<BatchUpdateTaskItem> = s.object<BatchUpdateTaskItem>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    taskId: s.string(),
    targetRunStatus: targetRunStatusSchema,
  },
  { additionalProperties: s.json() },
);
