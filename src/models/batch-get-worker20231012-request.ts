import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetWorkerIdentifierSchema,
  type BatchGetWorkerIdentifier,
} from "./batch-get-worker-identifier.js";

export type BatchGetWorker20231012Request = {
  /**
   * The list of worker identifiers to retrieve. You can specify up to 100 identifiers per request.
   */
  identifiers: BatchGetWorkerIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetWorker20231012RequestSchema: Schema<BatchGetWorker20231012Request> =
  s.object<BatchGetWorker20231012Request>(
    {
      identifiers: s.array(s.lazy(() => batchGetWorkerIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
