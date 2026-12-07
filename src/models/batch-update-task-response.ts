import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchUpdateTaskErrorSchema, type BatchUpdateTaskError } from "./batch-update-task-error.js";

export type BatchUpdateTaskResponse = {
  /** A list of errors for tasks that could not be updated. */
  errors: BatchUpdateTaskError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateTaskResponseSchema: Schema<BatchUpdateTaskResponse> =
  s.object<BatchUpdateTaskResponse>(
    {
      errors: s.array(s.lazy(() => batchUpdateTaskErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
