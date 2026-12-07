import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetJobIdentifierSchema, type BatchGetJobIdentifier } from "./batch-get-job-identifier.js";

export type BatchGetJob20231012Request = {
  /** The list of job identifiers to retrieve. You can specify up to 100 identifiers per request. */
  identifiers: BatchGetJobIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetJob20231012RequestSchema: Schema<BatchGetJob20231012Request> =
  s.object<BatchGetJob20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetJobIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
