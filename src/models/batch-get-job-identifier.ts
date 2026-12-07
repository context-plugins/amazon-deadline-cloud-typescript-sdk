import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetJobIdentifier = {
  /** The farm ID of the job. */
  farmId: string;
  /** The queue ID of the job. */
  queueId: string;
  /** The job ID. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetJobIdentifierSchema: Schema<BatchGetJobIdentifier> = s.object<BatchGetJobIdentifier>(
  {
    farmId: s.string(),
    queueId: s.string(),
    jobId: s.string(),
  },
  { additionalProperties: s.json() },
);
