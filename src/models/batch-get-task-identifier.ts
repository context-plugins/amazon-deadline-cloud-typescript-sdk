import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetTaskIdentifier = {
  /** The farm ID of the task. */
  farmId: string;
  /** The queue ID of the task. */
  queueId: string;
  /** The job ID of the task. */
  jobId: string;
  /** The step ID of the task. */
  stepId: string;
  /** The task ID. */
  taskId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTaskIdentifierSchema: Schema<BatchGetTaskIdentifier> = s.object<BatchGetTaskIdentifier>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
    taskId: s.string(),
  },
  { additionalProperties: s.json() },
);
