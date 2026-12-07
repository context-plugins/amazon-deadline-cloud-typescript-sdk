import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetSessionErrorSchema, type BatchGetSessionError } from "./batch-get-session-error.js";
import { batchGetSessionItemSchema, type BatchGetSessionItem } from "./batch-get-session-item.js";

export type BatchGetSessionResponse = {
  /** A list of sessions that were successfully retrieved. */
  sessions: BatchGetSessionItem[];
  /** A list of errors for sessions that could not be retrieved. */
  errors: BatchGetSessionError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionResponseSchema: Schema<BatchGetSessionResponse> =
  s.object<BatchGetSessionResponse>(
    {
      sessions: s.array(s.lazy(() => batchGetSessionItemSchema)),
      errors: s.array(s.lazy(() => batchGetSessionErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
