import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetTaskErrorSchema, type BatchGetTaskError } from "./batch-get-task-error.js";
import { batchGetTaskItemSchema, type BatchGetTaskItem } from "./batch-get-task-item.js";

export type BatchGetTaskResponse = {
  /** A list of tasks that were successfully retrieved. */
  tasks: BatchGetTaskItem[];
  /** A list of errors for tasks that could not be retrieved. */
  errors: BatchGetTaskError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTaskResponseSchema: Schema<BatchGetTaskResponse> = s.object<BatchGetTaskResponse>(
  {
    tasks: s.array(s.lazy(() => batchGetTaskItemSchema)),
    errors: s.array(s.lazy(() => batchGetTaskErrorSchema)),
  },
  { additionalProperties: s.json() },
);
