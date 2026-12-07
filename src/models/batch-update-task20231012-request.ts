import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchUpdateTaskItemSchema, type BatchUpdateTaskItem } from "./batch-update-task-item.js";

export type BatchUpdateTask20231012Request = {
  /** The list of tasks to update. You can specify up to 100 tasks per request. */
  tasks: BatchUpdateTaskItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateTask20231012RequestSchema: Schema<BatchUpdateTask20231012Request> =
  s.object<BatchUpdateTask20231012Request>(
    {
      tasks: s.array(s.lazy(() => batchUpdateTaskItemSchema)),
    },
    { additionalProperties: s.json() },
  );
