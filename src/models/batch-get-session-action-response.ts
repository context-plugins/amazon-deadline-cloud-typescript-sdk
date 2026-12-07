import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetSessionActionErrorSchema,
  type BatchGetSessionActionError,
} from "./batch-get-session-action-error.js";
import {
  batchGetSessionActionItemSchema,
  type BatchGetSessionActionItem,
} from "./batch-get-session-action-item.js";

export type BatchGetSessionActionResponse = {
  /** A list of session actions that were successfully retrieved. */
  sessionActions: BatchGetSessionActionItem[];
  /** A list of errors for session actions that could not be retrieved. */
  errors: BatchGetSessionActionError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionActionResponseSchema: Schema<BatchGetSessionActionResponse> =
  s.object<BatchGetSessionActionResponse>(
    {
      sessionActions: s.array(s.lazy(() => batchGetSessionActionItemSchema)),
      errors: s.array(s.lazy(() => batchGetSessionActionErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
