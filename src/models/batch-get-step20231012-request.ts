import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetStepIdentifierSchema, type BatchGetStepIdentifier } from "./batch-get-step-identifier.js";

export type BatchGetStep20231012Request = {
  /**
   * The list of step identifiers to retrieve. You can specify up to 100 identifiers per request.
   */
  identifiers: BatchGetStepIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetStep20231012RequestSchema: Schema<BatchGetStep20231012Request> =
  s.object<BatchGetStep20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetStepIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
