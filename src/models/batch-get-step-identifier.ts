import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetStepIdentifier = {
  /** The farm ID of the step. */
  farmId: string;
  /** The queue ID of the step. */
  queueId: string;
  /** The job ID of the step. */
  jobId: string;
  /** The step ID. */
  stepId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStepIdentifierSchema: Schema<BatchGetStepIdentifier> = s.object<BatchGetStepIdentifier>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
    stepId: s.string(),
  },
  { additionalProperties: s.json() },
);
