import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetTaskIdentifierSchema, type BatchGetTaskIdentifier } from "./batch-get-task-identifier.js";

export type BatchGetTask20231012Request = {
  /**
   * The list of task identifiers to retrieve. You can specify up to 100 identifiers per request.
   */
  identifiers: BatchGetTaskIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetTask20231012RequestSchema: Schema<BatchGetTask20231012Request> =
  s.object<BatchGetTask20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetTaskIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
