import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchUpdateJobErrorSchema, type BatchUpdateJobError } from "./batch-update-job-error.js";

export type BatchUpdateJobResponse = {
  /** A list of errors for jobs that could not be updated. */
  errors: BatchUpdateJobError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateJobResponseSchema: Schema<BatchUpdateJobResponse> = s.object<BatchUpdateJobResponse>(
  {
    errors: s.array(s.lazy(() => batchUpdateJobErrorSchema)),
  },
  { additionalProperties: s.json() },
);
