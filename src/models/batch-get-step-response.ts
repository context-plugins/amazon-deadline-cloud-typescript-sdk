import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetStepErrorSchema, type BatchGetStepError } from "./batch-get-step-error.js";
import { batchGetStepItemSchema, type BatchGetStepItem } from "./batch-get-step-item.js";

export type BatchGetStepResponse = {
  /** A list of steps that were successfully retrieved. */
  steps: BatchGetStepItem[];
  /** A list of errors for steps that could not be retrieved. */
  errors: BatchGetStepError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStepResponseSchema: Schema<BatchGetStepResponse> = s.object<BatchGetStepResponse>(
  {
    steps: s.array(s.lazy(() => batchGetStepItemSchema)),
    errors: s.array(s.lazy(() => batchGetStepErrorSchema)),
  },
  { additionalProperties: s.json() },
);
