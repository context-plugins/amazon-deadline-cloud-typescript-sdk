import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetWorkerErrorSchema, type BatchGetWorkerError } from "./batch-get-worker-error.js";
import { batchGetWorkerItemSchema, type BatchGetWorkerItem } from "./batch-get-worker-item.js";

export type BatchGetWorkerResponse = {
  /** A list of workers that were successfully retrieved. */
  workers: BatchGetWorkerItem[];
  /** A list of errors for workers that could not be retrieved. */
  errors: BatchGetWorkerError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetWorkerResponseSchema: Schema<BatchGetWorkerResponse> = s.object<BatchGetWorkerResponse>(
  {
    workers: s.array(s.lazy(() => batchGetWorkerItemSchema)),
    errors: s.array(s.lazy(() => batchGetWorkerErrorSchema)),
  },
  { additionalProperties: s.json() },
);
