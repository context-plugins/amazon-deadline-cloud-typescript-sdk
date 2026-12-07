import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetSessionActionIdentifierSchema,
  type BatchGetSessionActionIdentifier,
} from "./batch-get-session-action-identifier.js";

export type BatchGetSessionAction20231012Request = {
  /**
   * The list of session action identifiers to retrieve. You can specify up to 100 identifiers per
   * request.
   */
  identifiers: BatchGetSessionActionIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSessionAction20231012RequestSchema: Schema<BatchGetSessionAction20231012Request> =
  s.object<BatchGetSessionAction20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetSessionActionIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
