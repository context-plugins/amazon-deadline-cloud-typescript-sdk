import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetJobErrorSchema, type BatchGetJobError } from "./batch-get-job-error.js";
import { batchGetJobItemSchema, type BatchGetJobItem } from "./batch-get-job-item.js";

export type BatchGetJobResponse = {
  /** A list of jobs that were successfully retrieved. */
  jobs: BatchGetJobItem[];
  /** A list of errors for jobs that could not be retrieved. */
  errors: BatchGetJobError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetJobResponseSchema: Schema<BatchGetJobResponse> = s.object<BatchGetJobResponse>(
  {
    jobs: s.array(s.lazy(() => batchGetJobItemSchema)),
    errors: s.array(s.lazy(() => batchGetJobErrorSchema)),
  },
  { additionalProperties: s.json() },
);
