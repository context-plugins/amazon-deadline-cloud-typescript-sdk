import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchUpdateJobItemSchema, type BatchUpdateJobItem } from "./batch-update-job-item.js";

export type BatchUpdateJob20231012Request = {
  /** The list of jobs to update. You can specify up to 100 jobs per request. */
  jobs: BatchUpdateJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateJob20231012RequestSchema: Schema<BatchUpdateJob20231012Request> =
  s.object<BatchUpdateJob20231012Request>(
    {
      jobs: s.array(s.lazy(() => batchUpdateJobItemSchema)),
    },
    { additionalProperties: s.json() },
  );
