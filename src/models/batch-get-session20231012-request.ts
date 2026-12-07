import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetSessionIdentifierSchema,
  type BatchGetSessionIdentifier,
} from "./batch-get-session-identifier.js";

export type BatchGetSession20231012Request = {
  /**
   * The list of session identifiers to retrieve. You can specify up to 100 identifiers per request.
   */
  identifiers: BatchGetSessionIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSession20231012RequestSchema: Schema<BatchGetSession20231012Request> =
  s.object<BatchGetSession20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetSessionIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
